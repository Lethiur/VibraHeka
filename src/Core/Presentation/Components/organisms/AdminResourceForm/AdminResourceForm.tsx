import React from "react";
import { Form } from "react-bootstrap";
import PrimaryButton from "@core/Presentation/Components/atoms/PrimaryButton/PrimaryButton";
import "./AdminResourceForm.scss";

export interface AdminResourceFormProps {
  id?: string;
  onSubmit: (event: React.FormEvent<HTMLFormElement>) => void | Promise<void>;
  children: React.ReactNode;
  className?: string;
}

export interface AdminResourceFormSectionProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export interface AdminResourceFormFooterProps {
  summary?: React.ReactNode;
  cancelLabel?: string;
  onCancel?: () => void;
  submitLabel: React.ReactNode;
  submitDisabled?: boolean;
  loading?: boolean;
  className?: string;
}

const AdminResourceFormRoot = React.forwardRef<HTMLFormElement, AdminResourceFormProps>(
  ({ id, onSubmit, children, className }, ref) => (
    <Form
      ref={ref}
      id={id}
      noValidate
      className={`admin-resource-form ${className ?? ""}`}
      onSubmit={onSubmit}
    >
      {children}
    </Form>
  ),
);

AdminResourceFormRoot.displayName = "AdminResourceForm";

const AdminResourceFormSection: React.FC<AdminResourceFormSectionProps> = ({
  title,
  description,
  children,
  className,
}) => (
  <section className={`admin-resource-form__section ${className ?? ""}`}>
    {title && <h3 className="admin-resource-form__section-title">{title}</h3>}
    {description && <p className="admin-resource-form__section-description">{description}</p>}
    {children}
  </section>
);

const AdminResourceFormFooter: React.FC<AdminResourceFormFooterProps> = ({
  summary,
  cancelLabel,
  onCancel,
  submitLabel,
  submitDisabled,
  loading = false,
  className,
}) => (
  <footer className={`admin-resource-form__footer ${className ?? ""}`}>
    {summary && <div className="admin-resource-form__summary">{summary}</div>}
    <div className="admin-resource-form__actions">
      {onCancel && cancelLabel && (
        <PrimaryButton
          variant="dark-outline"
          label={cancelLabel}
          disabled={loading}
          onClick={onCancel}
        />
      )}
      <PrimaryButton
        type="submit"
        label={submitLabel}
        disabled={submitDisabled ?? loading}
      />
    </div>
  </footer>
);

/**
 * Shared layout organism for Admin creation/configuration forms following
 * the Organic Sanctuary aesthetic.
 */
const AdminResourceForm = Object.assign(AdminResourceFormRoot, {
  Section: AdminResourceFormSection,
  Footer: AdminResourceFormFooter,
});

export default AdminResourceForm;
