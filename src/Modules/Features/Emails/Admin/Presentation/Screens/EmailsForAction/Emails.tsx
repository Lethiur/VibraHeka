import UseGetEmailTemplates from "@emails/Admin/Presentation/Hooks/UseGetEmailTemplates";
import { EmailTemplate } from "@emails/Domain/Models/EmailTemplate";
import ErrorBox from "@core/Presentation/Components/atoms/ErrorBox/ErrorBox";
import UseSaveEmailTemplateForAction from "@emails/Admin/Presentation/Hooks/UseSaveEmailTemplateForAction";
import { ActionType } from "@emails/Domain/Models/ActionType";
import { EmailTemplateForAction } from "@emails/Domain/Models/EmailTemplateForAction";
import UseGetEmailTemplatesForActions from "@emails/Admin/Presentation/Hooks/UseGetEmailTemplatesForActions";
import { Container, Row } from "react-bootstrap";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "./Emails.scss";
import EmailActionTemplateSelector
    from "@emails/Admin/Presentation/Components/Molecules/EmailActionTemplateSelector/EmailActionTemplateSelector.tsx";

interface ActionTemplateConfig {
    actionType: ActionType;
    title: string;
    description: string;
    selectorLabel: string;
}

const actionTemplateConfigs: ActionTemplateConfig[] = [
    {
        actionType: ActionType.USER_VERIFICATION,
        title: "Verificación de cuenta",
        description: "Email que se envía cuando el usuario necesita validar su cuenta.",
        selectorLabel: "Selecciona la plantilla para verificación",
    },
    {
        actionType: ActionType.USER_REGISTERED,
        title: "Bienvenida",
        description: "Email inicial que confirma el registro y presenta el siguiente paso.",
        selectorLabel: "Selecciona la plantilla de bienvenida",
    },
    {
        actionType: ActionType.PASSWORD_RESET,
        title: "Recuperación de contraseña",
        description: "Email para restablecer el acceso cuando el usuario olvida su contraseña.",
        selectorLabel: "Selecciona la plantilla de reinicio de contraseña",
    },
    {
        actionType: ActionType.PASSWORD_CHANGED,
        title: "Cambio de contraseña",
        description: "Email que se envía cuando el usuario cambia su contraseña.",
        selectorLabel: "Selecciona la plantilla de cambio de contraseña",
    },
    {
        actionType: ActionType.SUBSCRIPTION_THANK_YOU,
        title: "Agradecimiento de suscripción",
        description: "Email enviado cuando el usuario confirma su suscripción.",
        selectorLabel: "Selecciona la plantilla de agradecimiento",
    },
    {
        actionType: ActionType.TRIAL_ENDING_SOON,
        title: "Periodo de prueba acabando",
        description: "Email enviado para avisar al usuario de que su periodo de prueba termina en 3 días.",
        selectorLabel: "Selecciona la plantilla de aviso",
    },
    {
        actionType: ActionType.SUBSCRIPTION_CANCELLED,
        title: "Suscripción cancelada",
        description: "Email enviado cuando el usuario cancela su suscripción.",
        selectorLabel: "Selecciona la plantilla de aviso",
    },
    {
        actionType: ActionType.SUBSCRIPTION_REACTIVATED,
        title: "Suscripción reactivada",
        description: "Email enviado cuando el usuario reactiva su suscripción.",
        selectorLabel: "Selecciona la plantilla de aviso",
    },
    {
        actionType: ActionType.FORGOT_PASSWORD_COMPLETED,
        title: "Recuperación de contraseña completada",
        description: "Email enviado cuando el usuario completa la recuperación de contraseña.",
        selectorLabel: "Selecciona la plantilla de aviso",
    }
];

export default function EmailsConfiguration() {
    const { t } = useTranslation();
    const { templates, loading: templatesLoading, error, GetTemplates } = UseGetEmailTemplates();
    const { SaveTemplateForAction, loading: saveLoading, error: saveError } = UseSaveEmailTemplateForAction();
    const {
        templates: templatesForActions,
        loading: templatesForActionsLoading,
        error: templatesForActionsError,
        GetTemplatesForActions,
    } = UseGetEmailTemplatesForActions();

    const [selectedByActionType, setSelectedByActionType] = useState<Record<number, EmailTemplate | null>>({
        [ActionType.USER_VERIFICATION]: null,
        [ActionType.USER_REGISTERED]: null,
        [ActionType.PASSWORD_RESET]: null,
    });

    useEffect(() => {
        GetTemplates();
        GetTemplatesForActions();
    }, []);

    function getTemplateByActionType(actionType: ActionType): EmailTemplate | null {
        const templateForAction: EmailTemplateForAction | undefined = templatesForActions.find(
            (tpl: EmailTemplateForAction) => tpl.ActionType === actionType
        );

        if (templateForAction === undefined) {
            return null;
        }

        return templates.find((item: EmailTemplate) => item.ID === templateForAction.TemplateID) ?? null;
    }

    function getSelectorValue(actionType: ActionType): EmailTemplate | null {
        return selectedByActionType[actionType] ?? getTemplateByActionType(actionType);
    }

    function getCurrentTemplateName(actionType: ActionType): string {
        return getTemplateByActionType(actionType)?.Name ?? "Sin configurar";
    }

    function updateSelectedTemplate(actionType: ActionType, template: EmailTemplate): void {
        setSelectedByActionType((prevState) => ({
            ...prevState,
            [actionType]: template,
        }));
    }

    function saveActionTemplate(actionType: ActionType): void {
        const selectedTemplate = selectedByActionType[actionType];
        if (selectedTemplate == null) return;

        SaveTemplateForAction({
            ActionType: actionType,
            TemplateID: selectedTemplate.ID,
        });
    }

    const selectorsLoading = templatesLoading || templatesForActionsLoading;
    const displayedError = error ?? saveError ?? templatesForActionsError;

    return (
        <Container fluid className="emails-config-page py-4 py-md-5">
            <ErrorBox
                message={displayedError
                    ? t(`errors.emails.${displayedError}`, {
                        defaultValue: t("errors.emails.GENERAL_ERROR"),
                    })
                    : null}
            />

            <div className="emails-config-header vh-surface-card mb-4 mb-md-5">
                <h1 className="mb-2">Emails transaccionales</h1>
                <p className="mb-0">
                    Configura que mensaje se envia en cada momento clave del journey del usuario.
                </p>
            </div>

            <Row className="g-4">
                {actionTemplateConfigs.map((config: ActionTemplateConfig) => (
                    <EmailActionTemplateSelector
                        key={config.actionType}
                        title={config.title}
                        description={config.description}
                        label={config.selectorLabel}
                        selectedTemplateName={getCurrentTemplateName(config.actionType)}
                        options={templates}
                        isLoading={selectorsLoading}
                        isSaving={saveLoading}
                        value={getSelectorValue(config.actionType)}
                        saveDisabled={selectedByActionType[config.actionType] == null}
                        onChange={(template : EmailTemplate) => updateSelectedTemplate(config.actionType, template)}
                        onSave={() => saveActionTemplate(config.actionType)}
                    />
                ))}
            </Row>
        </Container>
    );
}
