import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import UseCreatePrice from "@catalog/Admin/Presentation/Hooks/UseCreatePrice";
import { BillingInterval } from "@catalog/Domain/Enums/BillingInterval";
import { PriceKind } from "@catalog/Domain/Enums/PriceKind";
import { CreateSellableItemPriceEntity } from "@catalog/Domain/Entities/CreateSellableItemPriceEntity";
import { SellableItemPriceEntity } from "@catalog/Domain/Entities/SellableItemPriceEntity";

interface CreatePriceModalProps {
  show: boolean;
  refId?: string;
  sellableItemId: string;
  onHide: () => void;
  onSuccess: (createdPrice: SellableItemPriceEntity) => void;
}

export default function CreatePriceModal({ show, refId, sellableItemId, onHide, onSuccess }: CreatePriceModalProps) {
  const { t } = useTranslation();
  const { ShowNotification } = UseToast();
  const { CreatePrice, loading, error } = UseCreatePrice(refId);

  const [amount, setAmount] = useState("");
  const [amountError, setAmountError] = useState<string | undefined>(undefined);
  const [currency, setCurrency] = useState("EUR");
  const [kind, setKind] = useState<PriceKind>(PriceKind.OneTime);
  const [billingInterval, setBillingInterval] = useState<BillingInterval>(BillingInterval.Month);

  useEffect(() => {
    if (!error) return;
    ShowNotification(
      t("pages.admin.catalog.messages.error_title"),
      t(`errors.catalog.${error}`, { defaultValue: "No se pudo crear el precio." }),
      NotificationVariant.Error,
    );
  }, [error, ShowNotification, t]);

  const resetForm = () => {
    setAmount("");
    setAmountError(undefined);
    setCurrency("EUR");
    setKind(PriceKind.OneTime);
    setBillingInterval(BillingInterval.Month);
  };

  const handleSubmit = async () => {
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setAmountError("El importe debe ser mayor a 0.");
      return;
    }
    setAmountError(undefined);

    const data: CreateSellableItemPriceEntity = {
      ReferenceID: sellableItemId,
      Amount: parsedAmount,
      Currency: currency,
      Kind: kind,
      BillingInterval: kind === PriceKind.Recurring ? billingInterval : undefined,
    };

    const result = await CreatePrice(data);
    if (result) {
      resetForm();
      ShowNotification(
        t("pages.admin.catalog.messages.price_created"),
        t("pages.admin.catalog.messages.price_created"),
        NotificationVariant.Success,
      );
      onSuccess(result);
    }
  };

  const handleHide = () => {
    if (loading) return;
    resetForm();
    onHide();
  };

  const getErrorMessage = (): string | null => {
    if (!error) return null;
    return t(`errors.catalog.${error}`, { defaultValue: "No se pudo crear el precio." });
  };

  return (
    <VHModal
      show={show}
      backdrop={loading ? "static" : true}
      keyboard={!loading}
      onHide={handleHide}
      centered
    >
      <VHModal.Header closeButton={!loading}>
        <VHModal.Title>{t("pages.admin.catalog.form.title")}</VHModal.Title>
      </VHModal.Header>
      <VHModal.Body>
        <PrimaryTextInput
          name="amount"
          label={t("pages.admin.catalog.form.amount")}
          type="number"
          value={amount}
          error={amountError}
          onChange={(e) => {
            setAmount(e.target.value);
            if (amountError) setAmountError(undefined);
          }}
        />
        <div className="mb-3">
          <label htmlFor="price-currency" className="form-label">{t("pages.admin.catalog.form.currency")}</label>
          <select
            id="price-currency"
            className="form-select"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
          >
            <option value="EUR">EUR</option>
            <option value="USD">USD</option>
            <option value="ARS">ARS</option>
          </select>
        </div>
        <div className="mb-3">
          <label htmlFor="price-kind" className="form-label">{t("pages.admin.catalog.form.kind")}</label>
          <select
            id="price-kind"
            className="form-select"
            value={kind}
            onChange={(e) => setKind(parseInt(e.target.value, 10) as PriceKind)}
          >
            <option value={PriceKind.OneTime}>{t("pages.admin.catalog.form.kinds.0")}</option>
            <option value={PriceKind.Recurring}>{t("pages.admin.catalog.form.kinds.1")}</option>
          </select>
        </div>
        {kind === PriceKind.Recurring && (
          <div className="mb-3">
            <label htmlFor="price-billing-interval" className="form-label">{t("pages.admin.catalog.form.billing_interval")}</label>
            <select
              id="price-billing-interval"
              className="form-select"
              value={billingInterval}
              onChange={(e) => setBillingInterval(parseInt(e.target.value, 10) as BillingInterval)}
            >
              <option value={BillingInterval.Month}>{t("pages.admin.catalog.form.intervals.0")}</option>
              <option value={BillingInterval.Year}>{t("pages.admin.catalog.form.intervals.1")}</option>
            </select>
          </div>
        )}
        <ErrorBox message={getErrorMessage()} />
        <div className="d-flex justify-content-end mt-3">
          <PrimaryButton
            label={loading ? "..." : t("pages.admin.catalog.form.submit")}
            disabled={loading}
            onClick={handleSubmit}
          />
        </div>
      </VHModal.Body>
    </VHModal>
  );
}
