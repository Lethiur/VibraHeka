import { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook, waitFor } from "@testing-library/react";
import { err, ok } from "neverthrow";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";
import GenericUseMutation from "@core/Presentation/Hooks/GenericUseMutation";

interface SampleVariables {
  name: string;
  price: number;
}

describe("GenericUseMutation", () => {
  const createWrapper = (queryClient: QueryClient) =>
    ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

  it("captures InvalidEntityError in validationErrors without polluting error, and supports clearFieldError and reset", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    const mutationFn = jest.fn(async () => {
      throw new InvalidEntityError<SampleVariables>({
        name: "NAME_REQUIRED",
        price: "PRICE_REQUIRED",
      });
    });

    const { result } = renderHook(
      () =>
        GenericUseMutation<void, string, SampleVariables>(
          ["test", "validation"],
          mutationFn,
          { fallbackError: "GENERAL_ERROR" },
        ),
      { wrapper: createWrapper(queryClient) },
    );

    let outcome: Awaited<ReturnType<typeof result.current.executeResult>> | undefined;
    await act(async () => {
      outcome = await result.current.executeResult({ name: "", price: 0 });
    });

    expect(outcome).toEqual({ ok: false });
    expect(result.current.error).toBeNull();
    expect(result.current.validationErrors).toEqual({
      name: "NAME_REQUIRED",
      price: "PRICE_REQUIRED",
    });

    act(() => {
      result.current.clearFieldError("name");
    });
    expect(result.current.validationErrors).toEqual({ price: "PRICE_REQUIRED" });

    act(() => {
      result.current.reset();
    });
    expect(result.current.validationErrors).toBeUndefined();
    expect(result.current.error).toBeNull();
  });

  it("prevents synchronous double-submit and invalidates configured query keys on success", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries");
    const targetKey = ["catalog", "bundles"];

    let resolvePromise: (() => void) | undefined;
    const mutationFn = jest.fn(
      () =>
        new Promise<ReturnType<typeof ok<string, string>>>((resolve) => {
          resolvePromise = () => resolve(ok("created-id"));
        }),
    );

    const { result } = renderHook(
      () =>
        GenericUseMutation<string, string, SampleVariables>(
          ["test", "double-submit"],
          mutationFn,
          {
            invalidateQueryKeys: [targetKey],
            fallbackError: "GENERAL_ERROR",
          },
        ),
      { wrapper: createWrapper(queryClient) },
    );

    let firstPromise: Promise<unknown>;
    let secondPromise: Promise<unknown>;

    act(() => {
      firstPromise = result.current.executeResult({ name: "Bundle", price: 10 });
      secondPromise = result.current.executeResult({ name: "Bundle", price: 10 });
    });

    await waitFor(() => {
      expect(mutationFn).toHaveBeenCalledTimes(1);
    });

    await act(async () => {
      resolvePromise?.();
      const [first, second] = await Promise.all([firstPromise!, secondPromise!]);
      expect(first).toEqual({ ok: true, data: "created-id" });
      expect(second).toEqual({ ok: false });
    });

    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: targetKey });
  });

  it("returns domain error or fallbackError from executeResult when mutation fails", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    const domainFn = jest.fn(async () => err<"ok", string>("DOMAIN_ERROR"));
    const { result: domainHook } = renderHook(
      () =>
        GenericUseMutation<string, string, SampleVariables>(
          ["test", "domain-error"],
          domainFn,
          { fallbackError: "FALLBACK_ERROR" },
        ),
      { wrapper: createWrapper(queryClient) },
    );

    let domainResult: unknown;
    await act(async () => {
      domainResult = await domainHook.current.executeResult({ name: "x", price: 1 });
    });
    expect(domainResult).toEqual({ ok: false, error: "DOMAIN_ERROR" });
    await waitFor(() => {
      expect(domainHook.current.error).toBe("DOMAIN_ERROR");
    });

    const crashFn = jest.fn(async () => {
      throw new Error("boom");
    });
    const { result: crashHook } = renderHook(
      () =>
        GenericUseMutation<string, string, SampleVariables>(
          ["test", "fallback-error"],
          crashFn,
          { fallbackError: "FALLBACK_ERROR" },
        ),
      { wrapper: createWrapper(queryClient) },
    );

    let crashResult: unknown;
    await act(async () => {
      crashResult = await crashHook.current.executeResult({ name: "x", price: 1 });
    });
    expect(crashResult).toEqual({ ok: false, error: "FALLBACK_ERROR" });
    await waitFor(() => {
      expect(crashHook.current.error).toBe("FALLBACK_ERROR");
    });
  });

  it("resolves dynamic invalidateQueryKeys(variables, data) on success", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const invalidateSpy = jest.spyOn(queryClient, "invalidateQueries");
    const mutationFn = jest.fn(async (_vars: SampleVariables) => ok<string, string>("item-99"));

    const { result } = renderHook(
      () =>
        GenericUseMutation<string, string, SampleVariables>(
          ["test", "dynamic-invalidate"],
          mutationFn,
          {
            invalidateQueryKeys: (variables, data) => [
              ["items", variables.name],
              ["created", data],
            ],
          },
        ),
      { wrapper: createWrapper(queryClient) },
    );

    let outcome: unknown;
    await act(async () => {
      outcome = await result.current.executeResult({ name: "alpha", price: 25 });
    });

    expect(outcome).toEqual({ ok: true, data: "item-99" });
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ["items", "alpha"] });
    expect(invalidateSpy).toHaveBeenCalledWith({ queryKey: ["created", "item-99"] });
  });
});
