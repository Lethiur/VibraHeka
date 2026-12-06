import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { NotificationVariant } from "@core/Domain/Notifications/INotificationProvider";
import { UseToast } from "@core/Presentation/Hooks/UseToast";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryTextInput from "@core/Presentation/Components/molecules/PrimaryTextInput/PrimaryTextInput";
import SegmentedPillSelector from "@core/Presentation/Components/molecules/SegmentedPillSelector/SegmentedPillSelector";
import VHModal from "@core/Presentation/Components/molecules/VHModal/VHModal";
import AdminResourceForm from "@core/Presentation/Components/organisms/AdminResourceForm/AdminResourceForm";
import { SUPPORTED_CURRENCY_OPTIONS } from "@core/Utils/Utils";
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
  const formRef = useRef<HTMLFormElement>(null);

  const [amountError, setAmountError] = useState<string | undefined>(undefined);
  const [kind, setKind] = useState<PriceKind>(PriceKind.OneTime);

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
    formRef.current?.reset();
    setAmountError(undefined);
    setKind(PriceKind.OneTime);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

    const formData = new FormData(event.currentTarget);
    const parsedAmount = parseFloat((formData.get("amount") as string) ?? "");
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      setAmountError("El importe debe ser mayor a 0.");
      return;
    }
    setAmountError(undefined);

    const rawInterval = formData.get("billingInterval") as string | null;
    const parsedInterval = rawInterval !== null && rawInterval !== ""
      ? (parseInt(rawInterval, 10) as BillingInterval)
      : BillingInterval.Month;

    const data: CreateSellableItemPriceEntity = {
      ReferenceID: sellableItemId,
      Amount: parsedAmount,
      Currency: (formData.get("currency") as string) || "EUR",
      Kind: kind,
      BillingInterval: kind === PriceKind.Recurring ? parsedInterval : undefined,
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
        <AdminResourceForm
          key={show ? "open" : "closed"}
          ref={formRef}
          onSubmit={handleSubmit}
        >
          <AdminResourceForm.Section>
            <div className="admin-resource-form__pricing-row">
              <PrimaryTextInput
                name="amount"
                label={t("pages.admin.catalog.form.amount")}
                type="number"
                min="0.01"
                step="0.01"
                error={amountError}
                disabled={loading}
                onChange={() => {
                  if (amountError) setAmountError(undefined);
                }}
              />

              <SegmentedPillSelector<string>
                name="currency"
                label={t("pages.admin.catalog.form.currency")}
                options={SUPPORTED_CURRENCY_OPTIONS}
                defaultValue="EUR"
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
                name="billingInterval"
                label={t("pages.admin.catalog.form.billing_interval")}
                options={intervalOptions}
                defaultValue={BillingInterval.Month}
                disabled={loading}
              />
            )}
          </AdminResourceForm.Section>

          <ErrorBox message={getErrorMessage()} />

          <AdminResourceForm.Footer
            summary={<span className="admin-resource-form__summary-pill">{kindLabel}</span>}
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
