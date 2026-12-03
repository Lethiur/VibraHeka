import { useState } from "react";
import { useParams } from "react-router-dom";
import { Col, Container, Row } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import CreatePriceModal from "@catalog/Admin/Presentation/Components/CreatePriceModal/CreatePriceModal";
import PricesTable from "@catalog/Admin/Presentation/Components/PricesTable/PricesTable";
import UseGetSellableItem from "@catalog/Admin/Presentation/Hooks/UseGetSellableItem";
import UseTogglePriceActive from "@catalog/Admin/Presentation/Hooks/UseTogglePriceActive";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import "./ProductInfoPage.scss";

export default function ProductInfoPage() {
  const { refId = "" } = useParams<{ refId: string }>();
  const { t } = useTranslation();
  const { ShowNotification } = UseToast();

  const { item, loading, error } = UseGetSellableItem(refId);
  const { TogglePrice, loading: toggleLoading, error: toggleError } = UseTogglePriceActive(refId);

  const [showModal, setShowModal] = useState(false);

  const handleToggle = async (priceId: string, productId: string) => {
    const success = await TogglePrice(priceId, productId);
    if (success) {
      ShowNotification(
        t("pages.admin.catalog.messages.price_toggled"),
        t("pages.admin.catalog.messages.price_toggled"),
        NotificationVariant.Success,
      );
    } else {
      ShowNotification(
        t("pages.admin.catalog.messages.error_title"),
        t(`errors.catalog.${toggleError ?? CatalogErrors.TOGGLE_FAILED}`, {
          defaultValue: "No se pudo cambiar el estado del precio.",
        }),
        NotificationVariant.Error,
      );
    }
  };

  return (
    <>
      <CreatePriceModal
        show={showModal}
        refId={refId}
        sellableItemId={item?.SellableItemID ?? refId}
        onHide={() => setShowModal(false)}
        onSuccess={() => setShowModal(false)}
      />

      <Container fluid className="py-4 py-md-5 product-info-page">
        <section className="vh-surface-card mb-4 product-info-page__header">
          <div className="product-info-page__header-content">
            <div>
              <h1>{loading ? t("pages.admin.catalog.loading") : (item?.Name ?? t("pages.admin.catalog.title"))}</h1>
            </div>
            <PrimaryButton
              label={t("pages.admin.catalog.add_price")}
              onClick={() => setShowModal(true)}
              disabled={loading || !item}
            />
          </div>
        </section>

        <Row className="g-4">
          <Col lg={12}>
            <section className="vh-surface-card product-info-page__prices-panel">
              <h2>{t("pages.admin.catalog.prices_title")}</h2>

              <PricesTable
                prices={item?.Prices ?? []}
                sellableItemId={item?.SellableItemID}
                loading={loading}
                error={error}
                activationLoading={toggleLoading}
                onActivate={handleToggle}
              />
            </section>
          </Col>
        </Row>
      </Container>
    </>
  );
}
