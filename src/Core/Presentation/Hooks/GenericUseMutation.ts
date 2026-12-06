import { useCallback, useRef, useState } from "react";
import {
    MutationKey,
    QueryKey,
    UseMutateAsyncFunction,
    UseMutateFunction,
    UseMutationOptions,
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";
import { ValidationErrors } from "fluentvalidation-ts";
import { Result } from "neverthrow";
import InvalidEntityError from "@core/Application/Errors/InvalidEntityError";

type GenericUseMutationOptions<TData, TError, TVariables> = Pick<
    UseMutationOptions<TData, TError, TVariables>,
    "onSuccess" | "onError" | "retry" | "retryDelay"
> & {
    invalidateQueryKeys?: QueryKey[] | ((variables: TVariables, data: TData) => QueryKey[]);
    fallbackError?: TError;
};

export type MutationExecutionResult<TData, TError> =
    | { ok: true; data: TData }
    | { ok: false; error?: TError };

type GenericUseMutationReturn<TData, TError, TVariables, TEntity = TVariables> = {
    data: TData | undefined;
    error: TError | null;
    validationErrors: ValidationErrors<TEntity> | undefined;
    clearFieldError: (field: keyof TEntity) => void;
    loading: boolean;
    success: boolean;
    execute: UseMutateFunction<TData, TError, TVariables, unknown>;
    executeAsync: UseMutateAsyncFunction<TData, TError, TVariables, unknown>;
    executeResult: (variables: TVariables) => Promise<MutationExecutionResult<TData, TError>>;
    reset: () => void;
};

export default function GenericUseMutation<
    TData,
    TError,
    TVariables = void,
    TEntity = TVariables,
>(
    mutationKey: MutationKey,
    mutationFn: (variables: TVariables) => Promise<Result<TData, TError>>,
    options: GenericUseMutationOptions<TData, TError, TVariables> = {}
): GenericUseMutationReturn<TData, TError, TVariables, TEntity> {
    const queryClient = useQueryClient();
    const [validationErrors, setValidationErrors] = useState<ValidationErrors<TEntity> | undefined>(undefined);
    const submittingRef = useRef(false);

    const mutation = useMutation<TData, TError, TVariables>({
        mutationKey,
        mutationFn: async (variables: TVariables) => {
            const result = await mutationFn(variables);

            return result.match(
                (data) => data,
                (err) => { throw err; }
            );
        },
        retry: options.retry,
        retryDelay: options.retryDelay,
        onSuccess: async (...args) => {
            setValidationErrors(undefined);
            await options.onSuccess?.(...args);
            const [data, variables] = args;
            const keys = typeof options.invalidateQueryKeys === "function"
                ? options.invalidateQueryKeys(variables, data)
                : options.invalidateQueryKeys;
            if (keys?.length) {
                await Promise.all(
                    keys.map((key) =>
                        queryClient.invalidateQueries({ queryKey: key })
                    )
                );
            }
        },
        onError: (...args) => {
            const [err] = args;
            if ((err as unknown) instanceof InvalidEntityError) {
                setValidationErrors((err as unknown as InvalidEntityError<TEntity>).fieldErrors);
            }
            options.onError?.(...args);
        },
        onSettled: () => {
            submittingRef.current = false;
        },
    });

    const clearFieldError = useCallback((field: keyof TEntity) => {
        setValidationErrors((prev) => {
            if (!prev || !prev[field]) return prev;
            const next = { ...prev };
            delete next[field];
            return next;
        });
    }, []);

    const reset = useCallback(() => {
        setValidationErrors(undefined);
        mutation.reset();
    }, [mutation.reset]);

    const execute: UseMutateFunction<TData, TError, TVariables, unknown> = (
        variables,
        mutateOptions
    ) => {
        if (mutation.isPending || submittingRef.current) {
            return;
        }
        submittingRef.current = true;
        setValidationErrors(undefined);
        mutation.mutate(variables, mutateOptions);
    };

    const executeAsync: UseMutateAsyncFunction<TData, TError, TVariables, unknown> = async (
        variables,
        mutateOptions
    ) => {
        if (mutation.isPending || submittingRef.current) {
            return Promise.reject(new Error("Mutation already in progress"));
        }
        submittingRef.current = true;
        setValidationErrors(undefined);
        try {
            return await mutation.mutateAsync(variables, mutateOptions);
        } finally {
            submittingRef.current = false;
        }
    };

    const executeResult = async (
        variables: TVariables
    ): Promise<MutationExecutionResult<TData, TError>> => {
        if (mutation.isPending || submittingRef.current) {
            return { ok: false };
        }
        submittingRef.current = true;
        setValidationErrors(undefined);
        try {
            const data = await mutation.mutateAsync(variables);
            return { ok: true, data };
        } catch (caught: unknown) {
            if (caught instanceof InvalidEntityError) {
                setValidationErrors(caught.fieldErrors as ValidationErrors<TEntity>);
                return { ok: false };
            }
            const resolvedError =
                typeof caught === "string"
                    ? (caught as TError)
                    : options.fallbackError;
            return { ok: false, error: resolvedError };
        } finally {
            submittingRef.current = false;
        }
    };

    const rawError = mutation.error as unknown;
    const error: TError | null = rawError instanceof InvalidEntityError
        ? null
        : rawError
            ? (typeof rawError === "string"
                ? (rawError as TError)
                : (options.fallbackError ?? (rawError as TError)))
            : null;

    return {
        data: mutation.data,
        error,
        validationErrors,
        clearFieldError,
        loading: mutation.isPending,
        success: mutation.isSuccess,
        execute,
        executeAsync,
        executeResult,
        reset,
    };
}
