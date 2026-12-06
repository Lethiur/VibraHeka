import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import SegmentedPillSelector from "@core/Presentation/Components/molecules/SegmentedPillSelector/SegmentedPillSelector";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import { FormatPrice } from "@core/Utils/Utils";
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

const CURRENCY_OPTIONS = [
  { value: "EUR", label: "EUR" },
  { value: "USD", label: "USD" },
  { value: "ARS", label: "ARS" },
] as const;

export default function CreatePriceModal({
  show,
  refId,
  sellableItemId,
  onHide,
  onSuccess,
}: CreatePriceModalProps) {
  const { t } = useTranslation();
  const { ShowNotification } = UseToast();
  const { CreatePrice, loading, error } = UseCreatePrice(refId);

  const [amount, setAmount] = useState("");
  const [amountError, setAmountError] = useState<string | undefined>(undefined);
  const [currency, setCurrency] = useState("EUR");
  const [kind, setKind] = useState<PriceKind>(PriceKind.OneTime);
  const [billingInterval, setBillingInterval] = useState<BillingInterval>(BillingInterval.Month);

  const kindOptions = useMemo(() => [
    { value: PriceKind.OneTime, label: t("pages.admin.catalog.form.kinds.0") },
    { value: PriceKind.Recurring, label: t("pages.admin.catalog.form.kinds.1") },
  ], [t]);

  const intervalOptions = useMemo(() => [
    { value: BillingInterval.Month, label: t("pages.admin.catalog.form.intervals.0") },
    { value: BillingInterval.Year, label: t("pages.admin.catalog.form.intervals.1") },
  ], [t]);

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

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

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

  const parsedAmount = parseFloat(amount);
  const hasAmountPreview = amount.trim() !== "" && Number.isFinite(parsedAmount) && parsedAmount > 0;
  const kindLabel = kind === PriceKind.Recurring
    ? t("pages.admin.catalog.form.kinds.1")
    : t("pages.admin.catalog.form.kinds.0");

  return (
    <VHModal
      show={show}
      size="lg"
      backdrop={loading ? "static" : true}
      keyboard={!loading}
      onHide={handleHide}
      centered
    >
      <VHModal.Header closeButton={!loading}>
        <VHModal.Title>{t("pages.admin.catalog.form.title")}</VHModal.Title>
      </VHModal.Header>
      <VHModal.Body>
        <AdminResourceForm onSubmit={handleSubmit}>
          <AdminResourceForm.Section>
            <div className="admin-resource-form__pricing-row">
              <PrimaryTextInput
                name="amount"
                label={t("pages.admin.catalog.form.amount")}
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                error={amountError}
                disabled={loading}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (amountError) setAmountError(undefined);
                }}
              />

              <SegmentedPillSelector<string>
                label={t("pages.admin.catalog.form.currency")}
                options={CURRENCY_OPTIONS}
                value={currency}
                onChange={setCurrency}
                disabled={loading}
              />
            </div>

            <SegmentedPillSelector<PriceKind>
              label={t("pages.admin.catalog.form.kind")}
              options={kindOptions}
              value={kind}
              onChange={setKind}
              disabled={loading}
            />

            {kind === PriceKind.Recurring && (
              <SegmentedPillSelector<BillingInterval>
                label={t("pages.admin.catalog.form.billing_interval")}
                options={intervalOptions}
                value={billingInterval}
                onChange={setBillingInterval}
                disabled={loading}
              />
            )}
          </AdminResourceForm.Section>

          <ErrorBox message={getErrorMessage()} />

          <AdminResourceForm.Footer
            summary={
              <>
                <span className="admin-resource-form__summary-pill">{kindLabel}</span>
                {hasAmountPreview && (
                  <span className="admin-resource-form__summary-price">
                    {t("pages.admin.catalog.form.price_preview")}:{" "}
                    <strong>{FormatPrice(parsedAmount, currency)}</strong>
                  </span>
                )}
              </>
            }
            cancelLabel={t("pages.admin.catalog.form.cancel")}
            onCancel={handleHide}
            submitLabel={loading ? "..." : t("pages.admin.catalog.form.submit")}
            submitDisabled={loading}
            loading={loading}
          />
        </AdminResourceForm>
      </VHModal.Body>
    </VHModal>
  );
}
