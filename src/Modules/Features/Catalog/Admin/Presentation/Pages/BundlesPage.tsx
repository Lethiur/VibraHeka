import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import ConfirmationModal from "@core/Presentation/Components/molecules/ConfirmationModal/ConfirmationModal";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { UpdateBundleEntity } from "@catalog/Domain/Entities/UpdateBundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import UseGetBundles from "@catalog/Admin/Presentation/Hooks/UseGetBundles";
import UseCreateBundle from "@catalog/Admin/Presentation/Hooks/UseCreateBundle";
import UseUpdateBundle from "@catalog/Admin/Presentation/Hooks/UseUpdateBundle";
import UseToggleBundleVisibility from "@catalog/Admin/Presentation/Hooks/UseToggleBundleVisibility";
import UseDeleteBundle from "@catalog/Admin/Presentation/Hooks/UseDeleteBundle";
import UseBundleCatalogOptions from "@catalog/Admin/Presentation/Hooks/UseBundleCatalogOptions";
import CreateBundleForm from "@catalog/Admin/Presentation/Components/CreateBundleForm/CreateBundleForm";
import EditBundleForm from "@catalog/Admin/Presentation/Components/EditBundleForm/EditBundleForm";
import BundleList from "@catalog/Admin/Presentation/Components/BundleList/BundleList";
import "./BundlesPage.scss";

export default function BundlesPage() {
  const { t } = useTranslation();
  const { ShowNotification } = UseToast();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingBundle, setEditingBundle] = useState<BundleEntity | null>(null);
  const [toggleConfirmation, setToggleConfirmation] = useState<{ bundle: BundleEntity; activate: boolean } | null>(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState<BundleEntity | null>(null);

  const { bundles, loading, error: listError } = UseGetBundles();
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
  } = UseToggleBundleVisibility();
  const {
    DeleteBundle,
    loading: deleteLoading,
  } = UseDeleteBundle();
  const {
    options,
    componentNames,
    sourcesLoading,
    sourcesError,
  } = UseBundleCatalogOptions();

  const getBundleError = (errorCode: CatalogErrors): string =>
    t(`errors.catalog.${errorCode}`, { defaultValue: t("errors.catalog.GENERAL_ERROR") });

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
    const result = await CreateBundle(data);
    if (!result.ok) return;
    reset();
    setShowCreateModal(false);
    ShowNotification(
      t("pages.admin.bundles.messages.created"),
      t("pages.admin.bundles.messages.created"),
      NotificationVariant.Success,
    );
  };

  const handleUpdate = async (data: UpdateBundleEntity): Promise<void> => {
    const result = await UpdateBundle(data);
    if (!result.ok) return;
    resetUpdate();
    setEditingBundle(null);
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

    const result = await ToggleBundleVisibility({ bundleId: bundle.BundleID, visible: activate });
    if (result.ok) {
      ShowNotification(
        t("pages.admin.bundles.messages.visibility_updated"),
        t("pages.admin.bundles.messages.visibility_updated"),
        NotificationVariant.Success,
      );
    } else {
      ShowNotification(
        t("pages.admin.bundles.messages.error_title"),
        getBundleError(result.error ?? CatalogErrors.TOGGLE_BUNDLE_FAILED),
        NotificationVariant.Error,
      );
    }
  };

  const handleCloseDeleteConfirmation = () => {
    if (!deleteLoading) {
      setDeleteConfirmation(null);
    }
  };

  const handleConfirmDelete = async (): Promise<void> => {
    if (!deleteConfirmation) return;
    const bundle = deleteConfirmation;
    setDeleteConfirmation(null);

    const result = await DeleteBundle(bundle.BundleID);
    if (result.ok) {
      ShowNotification(
        t("pages.admin.bundles.messages.deleted"),
        t("pages.admin.bundles.messages.deleted"),
        NotificationVariant.Success,
      );
    } else {
      ShowNotification(
        t("pages.admin.bundles.messages.error_title"),
        getBundleError(result.error ?? CatalogErrors.DELETE_BUNDLE_FAILED),
        NotificationVariant.Error,
      );
    }
  };

  return (
    <>
      <ConfirmationModal
        show={deleteConfirmation !== null}
        title={t("pages.admin.bundles.delete_modal.title")}
        description={t("pages.admin.bundles.delete_modal.confirm")}
        confirmLabel={t("pages.admin.bundles.delete_modal.confirm_button")}
        cancelLabel={t("pages.admin.bundles.delete_modal.cancel_button")}
        loading={deleteLoading}
        onCancel={handleCloseDeleteConfirmation}
        onConfirm={handleConfirmDelete}
      />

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
          <CreateBundleForm
            key={showCreateModal ? "open" : "closed"}
            options={options}
            onSubmit={handleCreate}
            onCancel={closeCreateModal}
            loading={createLoading}
            error={createError}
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
            <BundleList
              bundles={bundles}
              componentNames={componentNames}
              loading={loading}
              error={listError}
              sourcesLoading={sourcesLoading}
              toggleLoading={toggleLoading}
              deleteLoading={deleteLoading}
              onEdit={handleOpenEdit}
              onRequestToggle={(bundle, activate) =>
                setToggleConfirmation({ bundle, activate })
              }
              onRequestDelete={setDeleteConfirmation}
            />
          </Col>
        </Row>
      </Container>
    </>
  );
}
