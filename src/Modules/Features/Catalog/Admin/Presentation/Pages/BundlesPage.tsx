import { useMemo, useState } from "react";
import { Col, Container, Row, Table } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import AppLoader from "@core/Presentation/Components/molecules/AppLoader/AppLoader";
import ConfirmationModal from "@core/Presentation/Components/molecules/ConfirmationModal/ConfirmationModal";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import { FormatPrice } from "@core/Utils/Utils";
import UseGetRecordings from "@recordings/Admin/Presentation/Hooks/UseGetRecordings";
import UseGetEvents from "@events/Admin/Presentation/Hooks/UseGetEvents";
import UseGetSubscriptionPlans from "@subscriptionPlans/Admin/Presentation/Hooks/UseGetSubscriptionPlans";
import { BundleComponentProductType } from "@catalog/Domain/Entities/BundleComponentEntity";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import UseGetBundles from "@catalog/Admin/Presentation/Hooks/UseGetBundles";
import UseCreateBundle from "@catalog/Admin/Presentation/Hooks/UseCreateBundle";
import UseUpdateBundle from "@catalog/Admin/Presentation/Hooks/UseUpdateBundle";
import UseToggleBundleVisibility from "@catalog/Admin/Presentation/Hooks/UseToggleBundleVisibility";
import CreateBundleForm, { BundleCatalogOption } from "@catalog/Admin/Presentation/Components/CreateBundleForm/CreateBundleForm";
import EditBundleForm from "@catalog/Admin/Presentation/Components/EditBundleForm/EditBundleForm";
import "./BundlesPage.scss";

function componentKey(type: BundleComponentProductType, referenceId: string): string {
  return `${type}:${referenceId}`;
}

export default function BundlesPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { ShowNotification } = UseToast();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingBundle, setEditingBundle] = useState<BundleEntity | null>(null);
  const [toggleConfirmation, setToggleConfirmation] = useState<{ bundle: BundleEntity; activate: boolean } | null>(null);

  const { bundles, loading, error: listError, refetch } = UseGetBundles();
  const {
    CreateBundle,
    loading: createLoading,
    error: createError,
    validationErrors,
    reset,
  } = UseCreateBundle();
  const {
    UpdateBundle,
    loading: updateLoading,
    error: updateError,
    validationErrors: updateValidationErrors,
    reset: resetUpdate,
  } = UseUpdateBundle();
  const {
    ToggleBundleVisibility,
    loading: toggleLoading,
    error: toggleError,
  } = UseToggleBundleVisibility();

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
      componentKey(option.ProductType, option.ReferenceID),
      `${t(`pages.admin.bundles.categories.${option.Category}`)} · ${option.Name}`,
    ])),
    [options, t],
  );

  const openCreateModal = () => {
    reset();
    setShowCreateModal(true);
  };

  const closeCreateModal = () => {
    if (createLoading) return;
    reset();
    setShowCreateModal(false);
  };

  const handleOpenEdit = (bundle: BundleEntity) => {
    resetUpdate();
    setEditingBundle(bundle);
  };

  const handleCloseEdit = () => {
    if (updateLoading) return;
    resetUpdate();
    setEditingBundle(null);
  };

  const handleCreate = async (data: Parameters<typeof CreateBundle>[0]): Promise<void> => {
    const success = await CreateBundle(data);
    if (!success) return;
    reset();
    setShowCreateModal(false);
    await refetch();
    ShowNotification(
      t("pages.admin.bundles.messages.created"),
      t("pages.admin.bundles.messages.created"),
      NotificationVariant.Success,
    );
  };

  const handleUpdate = async (data: UpdateBundleEntity): Promise<void> => {
    const success = await UpdateBundle(data);
    if (!success) return;
    resetUpdate();
    setEditingBundle(null);
    await refetch();
    ShowNotification(
      t("pages.admin.bundles.messages.updated"),
      t("pages.admin.bundles.messages.updated"),
      NotificationVariant.Success,
    );
  };

  const handleCloseToggleConfirmation = () => {
    if (!toggleLoading) {
      setToggleConfirmation(null);
    }
  };

  const handleConfirmToggleVisibility = async (): Promise<void> => {
    if (!toggleConfirmation) return;
    const { bundle, activate } = toggleConfirmation;
    setToggleConfirmation(null);

    const success = await ToggleBundleVisibility(bundle.BundleID, activate);
    if (success) {
      await refetch();
      ShowNotification(
        t("pages.admin.bundles.messages.visibility_updated"),
        t("pages.admin.bundles.messages.visibility_updated"),
        NotificationVariant.Success,
      );
    } else {
      ShowNotification(
        t("pages.admin.bundles.messages.error_title"),
        getBundleError(toggleError ?? CatalogErrors.TOGGLE_BUNDLE_FAILED),
        NotificationVariant.Error,
      );
    }
  };

  const getBundleError = (errorCode: CatalogErrors): string =>
    t(`errors.catalog.${errorCode}`, { defaultValue: t("errors.catalog.GENERAL_ERROR") });

  const sourcesLoading = recordingsLoading || eventsLoading || plansLoading;
  const sourcesError = recordingsError || eventsError || plansError;

  return (
    <>
      <ConfirmationModal
        show={toggleConfirmation !== null}
        title={toggleConfirmation?.activate
          ? t("pages.admin.bundles.activation_modal.activate_title")
          : t("pages.admin.bundles.activation_modal.deactivate_title")}
        description={toggleConfirmation?.activate
          ? t("pages.admin.bundles.activation_modal.activate_confirm")
          : t("pages.admin.bundles.activation_modal.deactivate_confirm")}
        confirmLabel={toggleConfirmation?.activate
          ? t("pages.admin.bundles.actions.activate")
          : t("pages.admin.bundles.actions.deactivate")}
        cancelLabel={t("pages.admin.bundles.activation_modal.cancel_button")}
        loading={toggleLoading}
        onCancel={handleCloseToggleConfirmation}
        onConfirm={handleConfirmToggleVisibility}
      />

      <VHModal
        show={showCreateModal}
        size="lg"
        className="bundles-page__modal"
        backdrop={createLoading ? "static" : true}
        keyboard={!createLoading}
        onHide={closeCreateModal}
        centered
      >
        <VHModal.Header closeButton={!createLoading}>
          <VHModal.Title>{t("pages.admin.bundles.form.title")}</VHModal.Title>
        </VHModal.Header>
        <VHModal.Body>
          {createError && <ErrorBox message={getBundleError(createError)} />}
          <CreateBundleForm
            key={showCreateModal ? "open" : "closed"}
            options={options}
            onSubmit={handleCreate}
            onCancel={closeCreateModal}
            loading={createLoading}
            validationErrors={validationErrors}
          />
        </VHModal.Body>
      </VHModal>

      <VHModal
        show={editingBundle !== null}
        size="lg"
        className="bundles-page__modal"
        backdrop={updateLoading ? "static" : true}
        keyboard={!updateLoading}
        onHide={handleCloseEdit}
        centered
      >
        <VHModal.Header closeButton={!updateLoading}>
          <VHModal.Title>{t("pages.admin.bundles.edit_modal.title")}</VHModal.Title>
        </VHModal.Header>
        <VHModal.Body>
          {editingBundle && (
            <EditBundleForm
              key={editingBundle.BundleID}
              bundle={editingBundle}
              options={options}
              onSubmit={handleUpdate}
              onCancel={handleCloseEdit}
              loading={updateLoading}
              error={updateError}
              validationErrors={updateValidationErrors}
            />
          )}
        </VHModal.Body>
      </VHModal>

      <Container fluid className="bundles-page py-4 py-md-5">
        <section className="vh-surface-card bundles-page__hero mb-4 p-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <h1>{t("pages.admin.bundles.title")}</h1>
            <p className="mb-0">{t("pages.admin.bundles.description")}</p>
          </div>
          <PrimaryButton
            label={t("pages.admin.bundles.create")}
            onClick={openCreateModal}
            disabled={sourcesLoading || !options.length}
          />
        </section>
        {sourcesError && (
          <ErrorBox message={t("pages.admin.bundles.catalog_load_failed")} />
        )}

        <Row>
          <Col>
            <section className="vh-surface-card bundles-page__list-panel p-4">
              <h2 className="h4">{t("pages.admin.bundles.list_title")}</h2>
              {loading ? (
                <AppLoader message={t("pages.admin.bundles.loading")} />
              ) : listError ? (
                <ErrorBox message={getBundleError(listError)} />
              ) : bundles.length === 0 ? (
                <p className="text-muted">{t("pages.admin.bundles.empty")}</p>
              ) : (
                <Table responsive hover>
                  <thead>
                    <tr>
                      <th>{t("pages.admin.bundles.columns.name")}</th>
                      <th>{t("pages.admin.bundles.columns.price")}</th>
                      <th>{t("pages.admin.bundles.columns.components")}</th>
                      <th>{t("pages.admin.bundles.columns.status")}</th>
                      <th>{t("pages.admin.bundles.columns.actions")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bundles.map((bundle: BundleEntity) => (
                      <tr key={bundle.BundleID}>
                        <td>{bundle.Name}</td>
                        <td>
                          {bundle.Prices.length ? (
                            <div className="bundles-page__prices">
                              {bundle.Prices.map((price) => (
                                <span key={price.PriceID} className="bundles-page__price-badge">
                                  {FormatPrice(price.Amount, price.Currency)}
                                </span>
                              ))}
                            </div>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td>
                          <div className="bundles-page__components">
                            {bundle.Components.map((component, index) => (
                              <span
                                key={`${component.ReferenceID}-${index}`}
                                className="bundles-page__component-chip"
                              >
                                {componentNames.get(componentKey(component.ProductType, component.ReferenceID))
                                  ?? component.ReferenceID}
                                {" × "}
                                {component.Quantity}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td>
                          <span
                            className={`bundles-page__badge ${
                              bundle.IsActive
                                ? "bundles-page__badge--active"
                                : "bundles-page__badge--inactive"
                            }`}
                          >
                            {bundle.IsActive
                              ? t("pages.admin.bundles.status.active")
                              : t("pages.admin.bundles.status.inactive")}
                          </span>
                        </td>
                        <td>
                          <div className="bundles-page__actions">
                            <PrimaryButton
                              variant="primary-outline"
                              label={t("pages.admin.bundles.actions.edit")}
                              onClick={() => handleOpenEdit(bundle)}
                            />
                            <PrimaryButton
                              variant="dark-outline"
                              disabled={toggleLoading}
                              label={
                                bundle.IsActive
                                  ? t("pages.admin.bundles.actions.deactivate")
                                  : t("pages.admin.bundles.actions.activate")
                              }
                              onClick={() =>
                                setToggleConfirmation({ bundle, activate: !bundle.IsActive })
                              }
                            />
                            <PrimaryButton
                              variant="primary-outline"
                              label={t("pages.admin.bundles.actions.manage_prices")}
                              onClick={() => navigate(`/admin/catalog/${bundle.BundleID}`)}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              )}
              {sourcesLoading && (
                <p className="text-muted mb-0 mt-3">{t("pages.admin.bundles.loading_components")}</p>
              )}
              {createError && !showCreateModal && <ErrorBox message={getBundleError(createError)} />}
            </section>
          </Col>
        </Row>
      </Container>
    </>
  );
}
