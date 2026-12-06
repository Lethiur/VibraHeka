import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import UseGetRecordings from "@recordings/Admin/Presentation/Hooks/UseGetRecordings";
import UseGetEvents from "@events/Admin/Presentation/Hooks/UseGetEvents";
import UseGetSubscriptionPlans from "@subscriptionPlans/Admin/Presentation/Hooks/UseGetSubscriptionPlans";
import {
  BundleCatalogOption,
  buildBundleComponentKey,
} from "@catalog/Admin/Presentation/Components/BundleComponentsPicker/BundleComponentsPicker";

/**
 * Aggregates active recordings, events, and subscription plans as selectable
 * bundle component options and lookup labels.
 */
export default function UseBundleCatalogOptions() {
  const { t } = useTranslation();
  const { recordings, loading: recordingsLoading, error: recordingsError } = UseGetRecordings();
  const { events, loading: eventsLoading, error: eventsError } = UseGetEvents();
  const { plans, loading: plansLoading, error: plansError } = UseGetSubscriptionPlans();

  const options = useMemo<BundleCatalogOption[]>(() => [
    ...recordings
      .filter((recording) => recording.IsActive !== false)
      .map((recording) => ({
        ReferenceID: recording.Id,
        ProductType: "digitalRecording" as const,
        Name: recording.Name,
        Category: "recordings",
      })),
    ...events
      .filter((event) => event.IsActive)
      .map((event) => ({
        ReferenceID: event.EventID,
        ProductType: "event" as const,
        Name: event.EventName,
        Category: "events",
      })),
    ...plans
      .filter((plan) => plan.IsActive)
      .map((plan) => ({
        ReferenceID: plan.SubscriptionPlanID,
        ProductType: "subscriptionPlan" as const,
        Name: plan.Name,
        Category: "subscription_plans",
      })),
  ], [events, plans, recordings]);

  const componentNames = useMemo(
    () => new Map(options.map((option) => [
      buildBundleComponentKey(option.ProductType, option.ReferenceID),
      `${t(`pages.admin.bundles.categories.${option.Category}`)} · ${option.Name}`,
    ])),
    [options, t],
  );

  const sourcesLoading = recordingsLoading || eventsLoading || plansLoading;
  const sourcesError = recordingsError || eventsError || plansError;

  return {
    options,
    componentNames,
    sourcesLoading,
    sourcesError,
  };
}
