import { Table } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import StatusBadge from "@core/Presentation/Components/atoms/StatusBadge/StatusBadge";
import AppLoader from "@core/Presentation/Components/molecules/AppLoader/AppLoader";
import { FormatPrice } from "@core/Utils/Utils";
import { BundleEntity } from "@catalog/Domain/Entities/BundleEntity";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { buildBundleComponentKey } from "@catalog/Admin/Presentation/Components/BundleComponentsPicker/BundleComponentsPicker";
import "./BundleList.scss";

export interface BundleListProps {
  bundles: BundleEntity[];
  componentNames: Map<string, string>;
  loading: boolean;
  error: CatalogErrors | null;
  sourcesLoading: boolean;
  toggleLoading: boolean;
  onEdit: (bundle: BundleEntity) => void;
  onRequestToggle: (bundle: BundleEntity, activate: boolean) => void;
}

export default function BundleList({
  bundles,
  componentNames,
  loading,
  error,
  sourcesLoading,
  toggleLoading,
  onEdit,
  onRequestToggle,
}: BundleListProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const getBundleError = (errorCode: CatalogErrors): string =>
    t(`errors.catalog.${errorCode}`, { defaultValue: t("errors.catalog.GENERAL_ERROR") });

  return (
    <section className="vh-surface-card bundle-list p-4">
      <h2 className="h4">{t("pages.admin.bundles.list_title")}</h2>

      {loading ? (
        <AppLoader message={t("pages.admin.bundles.loading")} />
      ) : error ? (
        <ErrorBox message={getBundleError(error)} />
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
            {bundles.map((bundle) => (
              <tr key={bundle.BundleID}>
                <td>{bundle.Name}</td>
                <td>
                  {bundle.Prices.length ? (
                    <div className="bundle-list__prices">
                      {bundle.Prices.map((price) => (
                        <span key={price.PriceID} className="bundle-list__price-badge">
                          {FormatPrice(price.Amount, price.Currency)}
                        </span>
                      ))}
                    </div>
                  ) : (
                    "—"
                  )}
                </td>
                <td>
                  <div className="bundle-list__components">
                    {bundle.Components.map((component, index) => (
                      <span
                        key={`${component.ReferenceID}-${index}`}
                        className="bundle-list__component-chip"
                      >
                        {componentNames.get(buildBundleComponentKey(component.ProductType, component.ReferenceID))
                          ?? component.ReferenceID}
                        {" × "}
                        {component.Quantity}
                      </span>
                    ))}
                  </div>
                </td>
                <td>
                  <StatusBadge
                    active={bundle.IsActive}
                    activeLabel={t("pages.admin.bundles.status.active")}
                    inactiveLabel={t("pages.admin.bundles.status.inactive")}
                  />
                </td>
                <td>
                  <div className="bundle-list__actions">
                    <PrimaryButton
                      variant="primary-outline"
                      label={t("pages.admin.bundles.actions.edit")}
                      onClick={() => onEdit(bundle)}
                    />
                    <PrimaryButton
                      variant="dark-outline"
                      disabled={toggleLoading}
                      label={
                        bundle.IsActive
                          ? t("pages.admin.bundles.actions.deactivate")
                          : t("pages.admin.bundles.actions.activate")
                      }
                      onClick={() => onRequestToggle(bundle, !bundle.IsActive)}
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
    </section>
  );
}
