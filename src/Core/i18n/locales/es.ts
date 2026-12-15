import { AuthErrorCodes } from "@auth/Domain/Errors/AuthErrorCodes";
import { AuthApplicationErrors } from "@auth/Application/Errors/AuthApplicationErrors";
import { ProfileApplicationErrors } from "@users/Application/Errors/ProfileApplicationErrors";
import { ProfileErrors } from "@users/Domain/Errors/ProfileErrors";
import { RecordingsApplicationErrors } from "@recordings/Admin/Application/Errors/RecordingsApplicationErrors";
import { RecordingsErrors } from "@recordings/Domain/Errors/RecordingsErrors";
import { CurrencyIsoCode } from "@recordings/Domain/Enums/CurrencyIsoCode";
import { RecordingTier } from "@recordings/Domain/Enums/RecordingTier";
import { RecordingType } from "@recordings/Domain/Enums/RecordingType";
import { EventsApplicationErrors } from "@events/Admin/Application/Errors/EventsApplicationErrors";
import { EventsErrors } from "@events/Domain/Errors/EventsErrors";
import { SubscriptionPlansApplicationErrors } from "@subscriptionPlans/Admin/Application/Errors/SubscriptionPlansApplicationErrors";
import { SubscriptionPlansErrors } from "@subscriptionPlans/Domain/Errors/SubscriptionPlansErrors";
import { CatalogErrors } from "@catalog/Domain/Errors/CatalogErrors";
import { BundleApplicationErrors } from "@catalog/Admin/Application/Errors/BundleApplicationErrors";
import { TherapistsErrors } from "@therapist/Domain/Errors/TherapistsErrors";
import { EmailTemplateErrors } from "@emails/Domain/Errors/EmailTemplateErrors";
import { SubscriptionErrors } from "@users/Domain/Errors/SubscriptionErrors";
import { AdminUpdateUserSubscriptionErrors } from "@users/Application/Errors/AdminUpdateUserSubscriptionErrors";

export const es = {
    translation: {
        errors: {
            title: "Error",
            auth: {
                [AuthErrorCodes.USER_ALREADY_EXISTS]: "El usuario o email ya existe en el sistema.",
                [AuthErrorCodes.INVALID_PASSWORD]: "La contraseña proporcionada no es válida.",
                [AuthErrorCodes.INVALID_FORM]: "Los datos del formulario son inválidos.",
                [AuthErrorCodes.USER_NOT_FOUND]: "Correo electrónico o contraseña incorrectos.",
                [AuthErrorCodes.INVALID_VERIFICATION_CODE]: "El código de verificación es inválido.",
                [AuthErrorCodes.WRONG_VERIFICATION_CODE]: "El código de verificación es incorrecto.",
                [AuthErrorCodes.INVALID_EMAIL]: "El formato del correo electrónico es inválido.",
                [AuthErrorCodes.INVALID_FULL_NAME]: "El nombre completo no cumple con los criterios requeridos.",
                [AuthErrorCodes.NOT_AUTHORIZED]: "No tienes autorización para realizar esta acción.",
                [AuthErrorCodes.EXPIRED_CODE]: "El código de verificación ha expirado.",
                [AuthErrorCodes.USER_NOT_CONFIRMED]: "La cuenta de usuario no ha sido confirmada.",
                [AuthErrorCodes.UNEXPECTED_ERROR]: "Ha ocurrido un error inesperado, por favor intenta nuevamente.",
                [AuthErrorCodes.UNEXPECTED_SERVER_ERROR]: "Ha ocurrido un error inesperado, por favor intenta nuevamente.",
                [AuthErrorCodes.UNKNOWN_ERROR]: "Error desconocido.",
                [AuthErrorCodes.TOO_MANY_ATTEMPTS]: "Se han realizado demasiados intentos. Espera unos minutos antes de volver a intentarlo.",
                [AuthApplicationErrors.FULL_NAME_NOT_PRESENT]: "El nombre es obligatorio",
                [AuthApplicationErrors.FULL_NAME_TOO_SHORT]: "El nombre debe tener al menos 2 caracteres",
                [AuthApplicationErrors.EMAIL_NOT_PRESENT]: "El email es obligatorio",
                [AuthApplicationErrors.EMAIL_INVALID]: "Debe ingresar un email válido",
                [AuthApplicationErrors.PASSWORD_NOT_PRESENT]: "La contraseña es obligatoria",
                [AuthApplicationErrors.PASSWORD_TOO_SHORT]: "La contraseña debe tener al menos 6 caracteres",
                [AuthApplicationErrors.PASSWORD_REQUIRES_UPPERCASE]: "La contraseña debe incluir al menos una mayúscula.",
                [AuthApplicationErrors.PASSWORD_REQUIRES_NUMBER]: "La contraseña debe incluir al menos un número.",
                [AuthApplicationErrors.PASSWORD_REQUIRES_SYMBOL]: "La contraseña debe incluir al menos un símbolo.",
                [AuthApplicationErrors.RESET_PASSWORD_TOKEN_NOT_PRESENT]: "El token de recuperacion no es valido o no existe.",
                [AuthApplicationErrors.PASSWORD_CONFIRMATION_NOT_PRESENT]: "La confirmacion de contraseña es obligatoria",
                [AuthApplicationErrors.PASSWORD_CONFIRMATION_TOO_SHORT]: "La confirmacion debe tener al menos 6 caracteres",
                [AuthApplicationErrors.PASSWORD_CONFIRMATION_MISMATCH]: "Las contraseñas no coinciden",
                [AuthApplicationErrors.VERIFICATION_CODE_TOO_SHORT]: "El código de verificación debe tener al menos 6 caracteres",
                [AuthApplicationErrors.VERIFICATION_CODE_NOT_PRESENT]: "El código de verificación es obligatorio",
                [AuthApplicationErrors.FIRST_NAME_NOT_PRESENT]: "El nombre es obligatorio",
                [AuthApplicationErrors.FIRST_NAME_TOO_SHORT]: "El nombre debe tener al menos 2 caracteres",
                [AuthApplicationErrors.MIDDLE_NAME_NOT_PRESENT]: "El primer apellido es obligatorio",
                [AuthApplicationErrors.MIDDLE_NAME_TOO_SHORT]: "El primer apellido debe tener al menos 2 caracteres",
                [AuthApplicationErrors.LAST_NAME_NOT_PRESENT]: "El segundo apellido es obligatorio",
                [AuthApplicationErrors.LAST_NAME_TOO_SHORT]: "El segundo apellido debe tener al menos 2 caracteres"
            },
            profile: {
                [ProfileErrors.INVALID_PROFILE_ID]: "El perfil indicado no es válido.",
                [ProfileErrors.INVALID_PASSWORD]: "La nueva contraseña no cumple los criterios de seguridad.",
                [ProfileErrors.NOT_AUTHORIZED]: "No tienes autorización para realizar esta acción.",
                [ProfileErrors.RATE_LIMITED]: "Demasiados intentos. Inténtalo de nuevo en unos minutos.",
                [ProfileErrors.GENERIC_ERROR]: "Ha ocurrido un error inesperado. Inténtalo nuevamente.",
                [ProfileErrors.UNEXPECTED_SERVER_ERROR]: "Ha ocurrido un error inesperado. Inténtalo nuevamente.",
                [ProfileApplicationErrors.CURRENT_PASSWORD_NOT_PRESENT]: "La contraseña actual es obligatoria.",
                [ProfileApplicationErrors.NEW_PASSWORD_NOT_PRESENT]: "La nueva contraseña es obligatoria.",
                [ProfileApplicationErrors.NEW_PASSWORD_TOO_SHORT]: "La nueva contraseña debe tener al menos 6 caracteres.",
                [ProfileApplicationErrors.NEW_PASSWORD_REQUIRES_UPPERCASE]: "La nueva contraseña debe incluir al menos una mayúscula.",
                [ProfileApplicationErrors.NEW_PASSWORD_REQUIRES_NUMBER]: "La nueva contraseña debe incluir al menos un número.",
                [ProfileApplicationErrors.NEW_PASSWORD_REQUIRES_SYMBOL]: "La nueva contraseña debe incluir al menos un símbolo.",
                [ProfileApplicationErrors.NEW_PASSWORD_CONFIRMATION_NOT_PRESENT]: "Debes confirmar la nueva contraseña.",
                [ProfileApplicationErrors.NEW_PASSWORD_CONFIRMATION_TOO_SHORT]: "La confirmación debe tener al menos 6 caracteres.",
                [ProfileApplicationErrors.PASSWORD_CONFIRMATION_MISMATCH]: "Las contraseñas no coinciden."
            },
            recordings: {
                [RecordingsErrors.NOT_AUTHORIZED]: "No tienes autorización para realizar esta acción.",
                [RecordingsErrors.UNAUTHORIZED]: "No tienes permisos para subir grabaciones.",
                [RecordingsErrors.NETWORK_ERROR]: "No se pudo conectar con el servidor.",
                [RecordingsErrors.UPLOAD_FAILED]: "No se pudo subir la grabación.",
                [RecordingsErrors.GENERAL_ERROR]: "Ha ocurrido un error al subir la grabación.",
                [RecordingsErrors.LIST_FAILED]: "No se pudo cargar el listado de grabaciones.",
                [RecordingsErrors.DELETE_FAILED]: "No se pudo eliminar la grabación.",
                [RecordingsErrors.TOGGLE_STATUS_FAILED]: "No se pudo cambiar el estado de la grabación.",
                [RecordingsErrors.UPDATE_FAILED]: "No se pudo actualizar la grabación.",
                [RecordingsErrors.NOT_FOUND]: "No se ha encontrado la grabación.",
                [RecordingsErrors.RECORDING_NOT_FOUND]: "No se ha encontrado la grabación.",
                [RecordingsErrors.CATALOG_NOT_FOUND]: "No se ha encontrado el elemento en el catálogo.",
                [RecordingsErrors.INVALID_NAME]: "El nombre de la grabación debe tener entre 3 y 200 caracteres.",
                [RecordingsErrors.INVALID_DESCRIPTION]: "La descripción debe tener entre 3 y 2000 caracteres.",
                [RecordingsErrors.INVALID_TYPE]: "El tipo de grabación seleccionado no es válido.",
                [RecordingsErrors.INVALID_TIER]: "El tier de grabación seleccionado no es válido.",
                [RecordingsErrors.INVALID_RECORDING_ID]: "El identificador de la grabación no es válido.",
                [RecordingsErrors.ONLY_FOR_SUBSCRIBERS]: "Necesitas una suscripción activa para acceder a esta grabación.",
                [RecordingsErrors.PERSISTENCE_FAILED]: "No se pudo guardar la grabación.",
                [RecordingsErrors.INVALID_FILE]: "El archivo de grabación no es válido.",
                [RecordingsErrors.URL_GENERATION_FAILED]: "No se pudo generar la URL de descarga de la grabación.",
                [RecordingsErrors.UNEXPECTED_SERVER_ERROR]: "Ha ocurrido un error inesperado. Inténtalo nuevamente.",
                [RecordingsApplicationErrors.NAME_REQUIRED]: "El nombre es obligatorio.",
                [RecordingsApplicationErrors.NAME_TOO_SHORT]: "El nombre debe tener al menos 3 caracteres.",
                [RecordingsApplicationErrors.NAME_TOO_LONG]: "El nombre no puede superar los 200 caracteres.",
                [RecordingsApplicationErrors.DESCRIPTION_REQUIRED]: "La descripción es obligatoria.",
                [RecordingsApplicationErrors.DESCRIPTION_TOO_SHORT]: "La descripción debe tener al menos 3 caracteres.",
                [RecordingsApplicationErrors.DESCRIPTION_TOO_LONG]: "La descripción no puede superar los 2000 caracteres.",
                [RecordingsApplicationErrors.TYPE_REQUIRED]: "El tipo es obligatorio.",
                [RecordingsApplicationErrors.TIER_REQUIRED]: "El tier es obligatorio.",
                [RecordingsApplicationErrors.FILE_REQUIRED]: "El archivo es obligatorio.",
                [RecordingsApplicationErrors.PRICE_REQUIRED]: "El precio debe ser mayor a 0",
                [RecordingsApplicationErrors.CURRENCY_REQUIRED]: "Selecciona una moneda válida",
            },
            catalog: {
                [CatalogErrors.UNAUTHORIZED]: "No tienes permisos para acceder al catálogo.",
                [CatalogErrors.NOT_AUTHORIZED]: "No tienes autorización para realizar esta acción.",
                [CatalogErrors.NETWORK_ERROR]: "No se pudo conectar con el servidor.",
                [CatalogErrors.NOT_FOUND]: "El producto no fue encontrado.",
                [CatalogErrors.SELLABLE_ITEM_NOT_FOUND]: "No se ha encontrado el producto en el catálogo.",
                [CatalogErrors.PRICE_NOT_FOUND]: "No se ha encontrado el precio.",
                [CatalogErrors.FETCH_FAILED]: "No se pudo cargar la información del producto.",
                [CatalogErrors.FETCH_PRICE_FAILED]: "No se pudo cargar la información del precio.",
                [CatalogErrors.CREATE_PRICE_FAILED]: "No se pudo crear el precio.",
                [CatalogErrors.INVALID_PRODUCT_TYPE]: "El tipo de producto no es válido.",
                [CatalogErrors.INVALID_PRODUCT_ID]: "El identificador del producto no es válido.",
                [CatalogErrors.INVALID_NAME]: "El nombre debe tener entre 3 y 200 caracteres.",
                [CatalogErrors.INVALID_DESCRIPTION]: "La descripción debe tener entre 3 y 2000 caracteres.",
                [CatalogErrors.INVALID_PRICE]: "El precio debe ser mayor o igual a 0.",
                [CatalogErrors.INVALID_BILLING_INTERVAL]: "El intervalo de facturación no es válido.",
                [CatalogErrors.INVALID_CURRENCY]: "La moneda seleccionada no es válida.",
                [CatalogErrors.CREATE_BUNDLE_FAILED]: "No se pudo crear el bundle.",
                [CatalogErrors.UPDATE_BUNDLE_FAILED]: "No se pudo actualizar el bundle.",
                [CatalogErrors.BUNDLE_NOT_FOUND]: "No se ha encontrado el bundle.",
                [CatalogErrors.INVALID_BUNDLE_COMPONENTS]: "Los componentes del bundle no son válidos.",
                [CatalogErrors.DELETE_BUNDLE_FAILED]: "No se pudo eliminar el bundle.",
                [CatalogErrors.TOGGLE_BUNDLE_FAILED]: "No se pudo cambiar el estado del bundle.",
                [CatalogErrors.FETCH_BUNDLES_FAILED]: "No se pudo cargar el listado de bundles.",
                [CatalogErrors.TOGGLE_FAILED]: "No se pudo cambiar el estado del precio.",
                [CatalogErrors.UNEXPECTED_SERVER_ERROR]: "Ha ocurrido un error inesperado. Inténtalo nuevamente.",
                [CatalogErrors.GENERAL_ERROR]: "Ha ocurrido un error inesperado.",
                bundle_validation: {
                    [BundleApplicationErrors.NAME_REQUIRED]: "El nombre es obligatorio.",
                    [BundleApplicationErrors.DESCRIPTION_REQUIRED]: "La descripción es obligatoria.",
                    [BundleApplicationErrors.DESCRIPTION_TOO_SHORT]: "La descripción debe tener al menos 3 caracteres.",
                    [BundleApplicationErrors.DESCRIPTION_TOO_LONG]: "La descripción no puede superar los 2000 caracteres.",
                    [BundleApplicationErrors.PRICE_REQUIRED]: "El precio debe ser mayor que cero.",
                    [BundleApplicationErrors.CURRENCY_REQUIRED]: "Selecciona una moneda válida.",
                    [BundleApplicationErrors.COMPONENTS_REQUIRED]: "Añade al menos un componente.",
                    [BundleApplicationErrors.COMPONENT_INVALID]: "Cada componente debe tener una referencia y una cantidad entera positiva.",
                },
            },
            emails: {
                INVALID_TEMPLATE_NAME: "El nombre de la plantilla es obligatorio.",
                TEMPLATE_NOT_FOUND: "La plantilla no fue encontrada.",
                GENERAL_ERROR: "Ha ocurrido un error inesperado al gestionar la plantilla.",
                [EmailTemplateErrors.STORAGE_FAILED]: "No se pudo guardar o recuperar el archivo de la plantilla.",
                [EmailTemplateErrors.UNEXPECTED_SERVER_ERROR]: "Ha ocurrido un error inesperado. Inténtalo nuevamente."
            },
            subscription: {
                [SubscriptionErrors.SUBSCRIPTION_NOT_FOUND]: "No se encontró ninguna suscripción para este usuario.",
                [SubscriptionErrors.ERROR_WHILE_SUBSCRIBING]: "No se pudo iniciar el proceso de suscripción.",
                [SubscriptionErrors.SUBSCRIPTION_IS_ACTIVE]: "La suscripción ya se encuentra activa.",
                [SubscriptionErrors.SUBSCRIPTION_IS_CANCELLED]: "La suscripción ya se encuentra cancelada.",
                [SubscriptionErrors.INVALID_ADMIN_SUBSCRIPTION_UPDATE]: "Los datos de actualización de la suscripción no son válidos.",
                [SubscriptionErrors.NOT_AUTHORIZED]: "No tienes autorización para realizar esta acción.",
                [SubscriptionErrors.UNAUTHORIZED]: "No tienes permisos para gestionar suscripciones.",
                [SubscriptionErrors.NETWORK_ERROR]: "No se pudo conectar con el servidor.",
                [SubscriptionErrors.RATE_LIMITED]: "Demasiadas peticiones. Inténtalo de nuevo en unos segundos.",
                [SubscriptionErrors.UNEXPECTED_SERVER_ERROR]: "Ha ocurrido un error inesperado. Inténtalo nuevamente.",
                [SubscriptionErrors.UNKNOWN_ERROR]: "Ha ocurrido un error inesperado. Inténtalo nuevamente.",
            },
            admin_subscription_update: {
                [AdminUpdateUserSubscriptionErrors.USER_ID_REQUIRED]: "El identificador de usuario es obligatorio.",
                [AdminUpdateUserSubscriptionErrors.UPDATE_FIELD_REQUIRED]: "Debes modificar al menos un campo para guardar.",
                [AdminUpdateUserSubscriptionErrors.INVALID_END_DATE]: "La fecha de fin no es válida.",
                [AdminUpdateUserSubscriptionErrors.NOT_FOUND]: "No se encontró la suscripción del usuario.",
                [AdminUpdateUserSubscriptionErrors.NOT_AUTHORIZED]: "No tienes autorización para realizar esta acción.",
                [AdminUpdateUserSubscriptionErrors.UNAUTHORIZED]: "No tienes permisos para actualizar suscripciones.",
                [AdminUpdateUserSubscriptionErrors.INVALID_UPDATE]: "Los datos de actualización de la suscripción no son válidos.",
                [AdminUpdateUserSubscriptionErrors.NETWORK_ERROR]: "No se pudo conectar con el servidor.",
                [AdminUpdateUserSubscriptionErrors.BACKEND_ERROR]: "No se pudo actualizar la suscripción.",
            },
            admin_users: {
                "US-019": "El límite de usuarios solicitado no es válido.",
                "US-020": "La sesión de paginación expiró. Vuelve a la primera página para continuar.",
            },
            therapists: {
                [TherapistsErrors.NOT_AUTHORIZED]: "No tienes autorización para realizar esta acción.",
                [TherapistsErrors.UNAUTHORIZED]: "No tienes permisos para gestionar terapeutas.",
                [TherapistsErrors.GENERAL_ERROR]: "No se pudo crear el terapeuta. Revisa los datos e inténtalo de nuevo.",
                [TherapistsErrors.EMAIL_TOO_LONG]: "El correo electrónico no puede superar los 320 caracteres.",
                [TherapistsErrors.UNEXPECTED_SERVER_ERROR]: "Ha ocurrido un error inesperado. Inténtalo nuevamente."
            },
            events: {
                [EventsErrors.NOT_AUTHORIZED]: "No tienes autorización para realizar esta acción.",
                [EventsErrors.UNAUTHORIZED]: "No tienes permisos para gestionar eventos.",
                [EventsErrors.NETWORK_ERROR]: "No se pudo conectar con el servidor.",
                [EventsErrors.CREATE_FAILED]: "No se pudo crear el evento.",
                [EventsErrors.UPDATE_FAILED]: "No se pudo actualizar el evento.",
                [EventsErrors.NOT_FOUND]: "No se ha encontrado el evento.",
                [EventsErrors.EVENT_NOT_FOUND]: "No se ha encontrado el evento.",
                [EventsErrors.INVALID_EVENT_ID]: "El identificador del evento no es válido.",
                [EventsErrors.CATALOG_NOT_FOUND]: "No se ha encontrado el elemento en el catálogo.",
                [EventsErrors.CATALOG_UPDATE_FAILED]: "No se pudo actualizar el evento en el catálogo.",
                [EventsErrors.UNEXPECTED_SERVER_ERROR]: "Ha ocurrido un error inesperado. Inténtalo nuevamente.",
                [EventsErrors.ZOOM_UPDATE_FAILED]: "No se pudo actualizar la reunión de Zoom del evento.",
                [EventsErrors.INVALID_NAME]: "El nombre del evento debe tener entre 3 y 200 caracteres.",
                [EventsErrors.INVALID_DESCRIPTION]: "La descripción debe tener entre 3 y 2000 caracteres.",
                [EventsErrors.INVALID_DURATION]: "La duración debe ser mayor a 0.",
                [EventsErrors.INVALID_TIMEZONE]: "La zona horaria no es válida.",
                [EventsErrors.INVALID_DATE]: "La fecha del evento no es válida.",
                [EventsErrors.GENERAL_ERROR]: "Ha ocurrido un error inesperado.",
                [EventsErrors.PERSISTENCE_FAILED]: "No se pudo guardar el evento.",
                [EventsErrors.LIST_FAILED]: "No se pudo cargar el listado de eventos.",
                [EventsErrors.DELETE_FAILED]: "No se pudo eliminar el evento.",
                [EventsErrors.TOGGLE_STATUS_FAILED]: "No se pudo cambiar el estado del evento.",
                [EventsApplicationErrors.NAME_REQUIRED]: "El nombre es obligatorio.",
                [EventsApplicationErrors.NAME_TOO_SHORT]: "El nombre debe tener al menos 3 caracteres.",
                [EventsApplicationErrors.NAME_TOO_LONG]: "El nombre no puede superar los 200 caracteres.",
                [EventsApplicationErrors.DESCRIPTION_REQUIRED]: "La descripción es obligatoria.",
                [EventsApplicationErrors.DESCRIPTION_TOO_SHORT]: "La descripción debe tener al menos 3 caracteres.",
                [EventsApplicationErrors.DESCRIPTION_TOO_LONG]: "La descripción no puede superar los 2000 caracteres.",
                [EventsApplicationErrors.DATE_REQUIRED]: "La fecha es obligatoria.",
                [EventsApplicationErrors.DATE_INVALID]: "La fecha no es válida.",
                [EventsApplicationErrors.DURATION_REQUIRED]: "La duración debe ser mayor a 0.",
                [EventsApplicationErrors.TIMEZONE_REQUIRED]: "La zona horaria es obligatoria.",
                [EventsApplicationErrors.TIMEZONE_TOO_LONG]: "La zona horaria no puede superar los 100 caracteres.",
                [EventsApplicationErrors.PRICE_REQUIRED]: "El precio debe ser mayor a 0.",
                [EventsApplicationErrors.CURRENCY_REQUIRED]: "Selecciona una moneda válida.",
            },
            subscription_plans: {
                [SubscriptionPlansErrors.NOT_AUTHORIZED]: "No tienes autorización para realizar esta acción.",
                [SubscriptionPlansErrors.UNAUTHORIZED]: "No tienes permisos para gestionar planes de suscripción.",
                [SubscriptionPlansErrors.NETWORK_ERROR]: "No se pudo conectar con el servidor.",
                [SubscriptionPlansErrors.NOT_FOUND]: "No se ha encontrado el plan de suscripción.",
                [SubscriptionPlansErrors.SELLABLE_ITEM_NOT_FOUND]: "No se ha encontrado el producto en el catálogo.",
                [SubscriptionPlansErrors.PLAN_NOT_FOUND]: "No se ha encontrado el plan de suscripción.",
                [SubscriptionPlansErrors.INVALID_PRODUCT_TYPE]: "El tipo de producto no es válido.",
                [SubscriptionPlansErrors.INVALID_PRODUCT_ID]: "El identificador del plan de suscripción no es válido.",
                [SubscriptionPlansErrors.UNEXPECTED_SERVER_ERROR]: "Ha ocurrido un error inesperado. Inténtalo nuevamente.",
                [SubscriptionPlansErrors.INVALID_NAME]: "El nombre del plan debe tener entre 3 y 200 caracteres.",
                [SubscriptionPlansErrors.INVALID_DESCRIPTION]: "La descripción debe tener entre 3 y 2000 caracteres.",
                [SubscriptionPlansErrors.INVALID_PRICE]: "El precio debe ser mayor o igual a 0.",
                [SubscriptionPlansErrors.INVALID_BILLING_INTERVAL]: "El intervalo de facturación no es válido.",
                [SubscriptionPlansErrors.INVALID_CURRENCY]: "La moneda seleccionada no es válida.",
                [SubscriptionPlansErrors.CREATE_FAILED]: "No se pudo crear el plan de suscripción.",
                [SubscriptionPlansErrors.UPDATE_FAILED]: "No se pudo actualizar el plan de suscripción.",
                [SubscriptionPlansErrors.GENERAL_ERROR]: "Ha ocurrido un error inesperado.",
                [SubscriptionPlansErrors.PERSISTENCE_FAILED]: "No se pudo guardar el plan de suscripción.",
                [SubscriptionPlansErrors.LIST_FAILED]: "No se pudo cargar el listado de planes de suscripción.",
                [SubscriptionPlansErrors.TOGGLE_STATUS_FAILED]: "No se pudo cambiar el estado del plan de suscripción.",
                [SubscriptionPlansApplicationErrors.NAME_REQUIRED]: "El nombre es obligatorio.",
                [SubscriptionPlansApplicationErrors.NAME_TOO_SHORT]: "El nombre debe tener al menos 3 caracteres.",
                [SubscriptionPlansApplicationErrors.NAME_TOO_LONG]: "El nombre no puede superar los 200 caracteres.",
                [SubscriptionPlansApplicationErrors.DESCRIPTION_REQUIRED]: "La descripción es obligatoria.",
                [SubscriptionPlansApplicationErrors.DESCRIPTION_TOO_SHORT]: "La descripción debe tener al menos 3 caracteres.",
                [SubscriptionPlansApplicationErrors.DESCRIPTION_TOO_LONG]: "La descripción no puede superar los 2000 caracteres.",
                [SubscriptionPlansApplicationErrors.PRICE_REQUIRED]: "El precio debe ser mayor a 0.",
                [SubscriptionPlansApplicationErrors.CURRENCY_REQUIRED]: "Selecciona una moneda válida.",
                [SubscriptionPlansApplicationErrors.BILLING_INTERVAL_REQUIRED]: "Selecciona un intervalo de facturación válido.",
            }
        },
        components: {
            auth: {
                password_strength: {
                    title: "Fuerza de contraseña",
                    empty: "Sin definir",
                    weak: "Debil",
                    medium: "Media",
                    good: "Buena",
                    strong: "Fuerte",
                    requirements: {
                        title: "Requisitos",
                        min_length: "Minimo {{count}} caracteres",
                        uppercase: "Al menos una mayúscula",
                        number: "Al menos un número",
                        symbol: "Al menos un símbolo"
                    }
                }
            },
            disclaimers: {
                account_required: {
                    title: "Tu espacio personal te espera",
                    text: "Crea tu cuenta gratuita en menos de un minuto para explorar la plataforma y activar tus 14 días de prueba gratis de la membresía (después 22€/mes, sin permanencia).",
                    cta_register: "Crear cuenta gratis",
                    cta_login: "Iniciar sesión"
                },
                subscription_required: {
                    title: "Contenido reservado para miembros",
                    text_before: "Los encuentros en directo están incluidos en la membresía de VibraHeka. Compartimos los enlaces de acceso cada semana en nuestro ",
                    text_highlight: "Grupo privado de WhatsApp",
                    text_after: ".",
                    cta_subscribe: "Activar mi membresía",
                    cta_subscribe_loading: "Preparando acceso seguro...",
                    cta_whats_included: "Ver qué incluye",
                    footer_note: "Además, como miembro tendrás acceso a todas las grabaciones bajo demanda desde tu área personal."
                }
            },
            navbar: {
                carmen_martin: "Carmen Martín"
            },
            footer: {
                carmen_martin: "Carmen Martín"
            }
        },

        pages: {
            activities: {
                account_required_note: "Las sesiones en vivo están incluidas en la membresía (14 días de prueba gratis, después 22€/mes). Crea tu cuenta para empezar."
            },
            recordings: {
                card: {
                    watch: "Reproducir sesión",
                    subscribe: "Desbloquear con membresía",
                    subscribe_loading: "Preparando acceso...",
                    restricted: "Disponible con cuenta",
                },
                messages: {
                    error_url_title: "Error al cargar la grabación",
                },
            },
            profile: {
                title: "Mi perfil",
                avatar_alt: "Avatar de usuario",
                messages: {
                    saved_profile_title: "Éxito",
                    saved_profile_message: "Perfil guardado correctamente.",
                    error_profile_title: "Error",
                    error_profile_message: "No se pudo guardar el perfil.",
                },
                fields: {
                    firstName: "Nombre",
                    middleName: "Primer apellido",
                    lastName: "Segundo apellido",
                    email: "Correo electrónico",
                    email_help: "El correo electrónico no se puede cambiar.",
                    phone: "Teléfono",
                    phone_help: "El teléfono no se puede cambiar.",
                    bio: "Sobre mí",
                },
                actions: {
                    edit_profile: "Editar perfil",
                    change_password: "Cambiar contraseña",
                    cancel: "Cancelar",
                    save: "Guardar cambios",
                    saving: "Guardando...",
                },
                change_password: {
                    title: "Cambiar contraseña",
                    current_password_label: "Contraseña actual",
                    new_password_label: "Nueva contraseña",
                    confirm_password_label: "Repite la nueva contraseña",
                    submit: "Actualizar contraseña",
                    success_title: "Contraseña actualizada",
                    success_message: "La contraseña se actualizó correctamente.",
                    error_title: "Error",
                    error_fallback: "No se pudo cambiar la contraseña.",
                },
                subscription: {
                    title: "Tu membresía",
                    whats_included: "Ver beneficios",
                    status_label: "Estado",
                    statuses: {
                        no_subscription: "Sin suscripción activa",
                        pending_payment: "Pendiente de pago",
                        active: "Activa",
                        pending_cancel: "Pendiente de cancelación",
                        cancelled: "Cancelada",
                        trialing: "En periodo de prueba",
                        created: "A la espera de confirmación de pago",
                        unknown: "Desconocido",
                    },
                    date_labels: {
                        no_renewal: "Sin fecha de renovación",
                        no_expiration: "Sin fecha de expiración",
                        payment: "Fecha de pago",
                        renewal: "Fecha de renovación",
                        cancelation: "Fecha de cancelación",
                        first_invoice: "Fecha primera factura",
                    },
                    actions: {
                        resume_payment_hint: "Si no has completado el pago pulsa aquí",
                        resume_payment: "Reanudar pago",
                        processing_payment: "Procesando tu pago...",
                        subscribe: "Suscribirme",
                        view_invoices: "Ver facturas",
                        manage: "Gestionar suscripción",
                        cancel: "Cancelar suscripción",
                        reactivate: "Reactivar",
                        period_closed: "El periodo de suscripción ha finalizado.",
                    },
                    cancel_modal: {
                        title: "Confirmar cancelación",
                        body: "Tu suscripción se mantendrá activa hasta el final del periodo actual. ¿Quieres continuar con la cancelación?",
                        keep: "No, mantener suscripción",
                        confirm: "Sí, cancelar suscripción",
                        cancelling: "Cancelando...",
                    },
                    payment_session_active_until: "Tu sesión de pago sigue activa hasta el {{date}}.",
                },
            },
            admin: {
                title: "Panel de administración",
                nav: {
                    dashboard: "Dashboard",
                    therapists: "Terapeutas",
                    users: "Usuarios",
                    emails: "Emails transaccionales",
                    email_templates: "Plantillas de correo",
                    recordings: "Grabaciones",
                    events: "Eventos",
                    subscription_plans: "Planes de suscripción",
                    bundles: "Bundles",
                    groups: {
                        catalog: "Catálogo",
                        communications: "Comunicaciones",
                        team: "Equipo",
                    },
                },
                emails: {
                    title: "Plantillas de correo",
                    loading: "Cargando...",
                    count_text: "Hay: {{count}} plantillas",
                    templates_list_title: "Plantillas",
                    messages: {
                        saved_title: "Éxito",
                        saved_content: "Contenido guardado correctamente",
                        created_title: "Éxito",
                        created_content: "Plantilla creada correctamente",
                        upload_success_title: "Éxito",
                        upload_success_content: "Archivo adjunto subido",
                        error_title: "Error",
                        save_error: "Error al guardar el contenido",
                        upload_error: "Error al subir adjunto",
                        no_template_selected: "No se seleccionó ninguna plantilla"
                    },
                    form: {
                        create_title: "Crear plantilla",
                        name_label: "Nombre de plantilla",
                        submit_button: "Crear plantilla",
                        cancel_button: "Cancelar",
                    }
                },
                recordings: {
                    title: "Grabaciones",
                    description: "Sube nuevas grabaciones y prepara la gestión del catálogo de contenido.",
                    new_recording_button: "Nueva grabación",
                    upload_modal: {
                        title: "Subiendo grabación...",
                        description: "Por favor, espera mientras se sube el archivo. No cierres esta ventana."
                    },
                    messages: {
                        success_title: "Éxito",
                        success_content: "Grabación subida correctamente.",
                        error_title: "Error"
                    },
                    activation_modal: {
                        activate_title: "Confirmar activación",
                        deactivate_title: "Confirmar desactivación",
                        cancel_button: "Cancelar",
                    },
                    edit_modal: {
                        title: "Editar grabación",
                        submit_button: "Guardar cambios",
                        submitting_button: "Guardando...",
                        cancel_button: "Cancelar",
                        success_title: "Éxito",
                        success_content: "Grabación actualizada correctamente.",
                    },
                    status: {
                        active: "Activa",
                        inactive: "Inactiva"
                    },
                    errors: {
                        [RecordingsApplicationErrors.NAME_REQUIRED]: "El nombre es obligatorio.",
                        [RecordingsApplicationErrors.DESCRIPTION_REQUIRED]: "La descripción es obligatoria.",
                        [RecordingsApplicationErrors.TYPE_REQUIRED]: "El tipo es obligatorio.",
                        [RecordingsApplicationErrors.FILE_REQUIRED]: "El archivo es obligatorio.",
                    },
                    form: {
                        title: "Subir grabación",
                        name_label: "Nombre",
                        description_label: "Descripción",
                        type_label: "Tipo",
                        tier_label: "Tier",
                        type_placeholder: "Selecciona un tipo",
                        tier_placeholder: "Selecciona un tier",
                        file_label: "Archivo",
                        file_name_label: "Nombre del archivo",
                        price_label: "Precio",
                        currency_label: "Moneda",
                        currency_placeholder: "Selecciona una moneda",
                        submit_button: "Subir grabación",
                        submitting_button: "Subiendo...",
                        cancel_button: "Cancelar",
                        choose_file_button: "Elegir archivo",
                        change_file_button: "Cambiar archivo",
                        file_placeholder: "Ningún archivo seleccionado",
                        price_preview: "Precio",
                        sections: {
                            details: "Detalles de la grabación",
                            classification: "Clasificación",
                            pricing_and_file: "Precio y archivo",
                        },
                        currencies: {
                            [CurrencyIsoCode.USD]: "Dólar (USD)",
                            [CurrencyIsoCode.ARS]: "Peso Argentino (ARS)",
                            [CurrencyIsoCode.EUR]: "Euro (EUR)",
                        },
                        types: {
                            [RecordingType.MEDITACION]: "Meditación",
                            [RecordingType.MASTERCLASS]: "Masterclass",
                            [RecordingType.TALLER]: "Taller",
                            [RecordingType.CONSTELLATION]: "Constelaciones",
                        },
                        tiers: {
                            [RecordingTier.FREE]: "Gratis",
                            [RecordingTier.PREMIUM]: "Premium",
                            [RecordingTier.DISCOUNT_FOR_MEMBERS]: "Descuento para miembros",
                        }
                    },
                    list: {
                        title: "Listado de grabaciones",
                        description: "Gestiona las grabaciones disponibles en el catálogo.",
                        empty: "No hay grabaciones disponibles.",
                        loading: "Cargando grabaciones...",
                        edit_button: "Editar",
                        delete_button: "Eliminar",
                        deleting_button: "Eliminando...",
                        delete_confirm: "¿Estás seguro de que deseas eliminar esta grabación?",
                        delete_success_title: "Éxito",
                        delete_success_content: "Grabación eliminada correctamente.",
                        activate_button: "Activar",
                        deactivate_button: "Desactivar",
                        activate_confirm: "¿Estás seguro de que deseas activar esta grabación?",
                        deactivate_confirm: "¿Estás seguro de que deseas desactivar esta grabación?",
                        toggle_success_title: "Éxito",
                        toggle_success_content: "Estado de la grabación actualizado correctamente.",
                        columns: {
                            name: "Nombre",
                            description: "Descripción",
                            type: "Tipo",
                            tier: "Tier",
                            status: "Estado",
                            created: "Fecha",
                            actions: "Acciones",
                            manage_prices: "Gestionar precios",
                        }
                    }
                },
                catalog: {
                    title: "Información del producto",
                    loading: "Cargando producto...",
                    prices_title: "Precios",
                    prices_empty: "No hay precios configurados.",
                    add_price: "Añadir precio",
                    form: {
                        title: "Nuevo precio",
                        amount: "Importe",
                        currency: "Moneda",
                        kind: "Tipo",
                        billing_interval: "Intervalo de facturación",
                        cancel: "Cancelar",
                        price_preview: "Importe",
                        submit: "Crear precio",
                        kinds: {
                            "0": "Único",
                            "1": "Recurrente",
                        },
                        intervals: {
                            "null": "No aplica",
                            "0": "Mensual",
                            "1": "Anual",
                        },
                    },
                    table: {
                        amount: "Importe",
                        currency: "Moneda",
                        kind: "Tipo",
                        interval: "Intervalo",
                        active: "Activo",
                        inactive: "Inactivo",
                        actions: "Acciones",
                        activate: "Activar",
                        deactivate: "Desactivar",
                    },
                    messages: {
                        price_created: "Precio creado correctamente.",
                        price_toggled: "Estado del precio actualizado.",
                        error_title: "Error",
                    },
                },
                bundles: {
                    title: "Bundles",
                    description: "Crea bundles vendibles con precio propio y componentes del catálogo.",
                    create: "Crear bundle",
                    list_title: "Bundles disponibles",
                    loading: "Cargando bundles...",
                    loading_components: "Cargando componentes del catálogo...",
                    catalog_load_failed: "No se pudieron cargar algunas categorías del catálogo.",
                    empty: "Todavía no hay bundles configurados.",
                    status: {
                        active: "Activo",
                        inactive: "Inactivo",
                    },
                    columns: {
                        name: "Nombre",
                        description: "Descripción",
                        components: "Componentes",
                        status: "Estado",
                        actions: "Acciones",
                    },
                    actions: {
                        edit: "Editar",
                        activate: "Activar",
                        deactivate: "Desactivar",
                        delete: "Eliminar",
                        deleting: "Eliminando...",
                        manage_prices: "Gestionar precios",
                    },
                    edit_modal: {
                        title: "Editar bundle",
                        submit_button: "Guardar cambios",
                        submitting_button: "Guardando...",
                        cancel_button: "Cancelar",
                    },
                    activation_modal: {
                        activate_title: "Confirmar activación",
                        deactivate_title: "Confirmar desactivación",
                        activate_confirm: "¿Estás seguro de que deseas activar este bundle?",
                        deactivate_confirm: "¿Estás seguro de que deseas desactivar este bundle?",
                        cancel_button: "Cancelar",
                    },
                    delete_modal: {
                        title: "Confirmar eliminación",
                        confirm: "¿Estás seguro de que deseas eliminar este bundle? Esta acción no se puede deshacer.",
                        confirm_button: "Eliminar",
                        cancel_button: "Cancelar",
                    },
                    categories: {
                        recordings: "Grabación",
                        events: "Evento",
                        subscription_plans: "Plan de suscripción",
                        bundles: "Bundle",
                    },
                    form: {
                        title: "Nuevo bundle",
                        name: "Nombre",
                        name_placeholder: "Ej. Pack bienestar integral",
                        description: "Descripción",
                        description_placeholder: "Describe qué incluye este bundle...",
                        price: "Precio",
                        price_placeholder: "0.00",
                        currency: "Moneda",
                        components: "Componentes del catálogo",
                        component: "Componente",
                        quantity: "Cantidad",
                        add_component: "Añadir componente",
                        remove_component: "Quitar componente",
                        no_components: "Añade al menos un componente.",
                        all_categories: "Todos",
                        search_placeholder: "Buscar por nombre...",
                        clear_search: "Limpiar búsqueda",
                        add_button: "Añadir",
                        added_button: "Añadido",
                        selected_title: "Incluidos en el bundle ({{count}})",
                        empty_search: "No hay elementos que coincidan con tu búsqueda.",
                        empty_catalog: "No hay elementos disponibles en esta categoría.",
                        empty_selected: "Todavía no has añadido componentes. Elige alguno de la lista superior.",
                        decrease_quantity: "Reducir cantidad de {{name}}",
                        increase_quantity: "Aumentar cantidad de {{name}}",
                        summary_items: "{{components}} componentes · {{units}} unidades",
                        price_preview: "Precio final",
                        cancel: "Cancelar",
                        submit: "Crear bundle",
                        submitting: "Creando...",
                    },
                    messages: {
                        created: "Bundle creado correctamente.",
                        updated: "Bundle actualizado correctamente.",
                        deleted: "Bundle eliminado correctamente.",
                        visibility_updated: "Estado del bundle actualizado correctamente.",
                        error_title: "Error",
                    },
                },
                events: {
                    title: "Eventos",
                    description: "Crea y gestiona los eventos programados.",
                    new_event_button: "Nuevo evento",
                    messages: {
                        success_title: "Éxito",
                        success_content: "Evento creado correctamente.",
                        error_title: "Error"
                    },
                    activation_modal: {
                        activate_title: "Confirmar activación",
                        deactivate_title: "Confirmar desactivación",
                        cancel_button: "Cancelar",
                    },
                    edit_modal: {
                        title: "Editar evento",
                        submit_button: "Guardar cambios",
                        submitting_button: "Guardando...",
                        cancel_button: "Cancelar",
                        success_title: "Éxito",
                        success_content: "Evento actualizado correctamente.",
                    },
                    status: {
                        active: "Activo",
                        inactive: "Inactivo"
                    },
                    form: {
                        title: "Crear evento",
                        name_label: "Nombre",
                        description_label: "Descripción",
                        date_label: "Fecha y hora",
                        duration_label: "Duración (minutos)",
                        timezone_label: "Zona horaria",
                        timezone_placeholder: "Selecciona una zona horaria",
                        price_label: "Precio",
                        currency_label: "Moneda",
                        currency_placeholder: "Selecciona una moneda",
                        cancel_button: "Cancelar",
                        duration_summary: "{{minutes}} min",
                        price_preview: "Precio",
                        sections: {
                            details: "Detalles del evento",
                            schedule: "Fecha y horario",
                            pricing: "Precio",
                        },
                        submit_button: "Crear evento",
                        submitting_button: "Creando..."
                    },
                    list: {
                        title: "Listado de eventos",
                        description: "Gestiona los eventos programados.",
                        empty: "No hay eventos disponibles.",
                        loading: "Cargando eventos...",
                        edit_button: "Editar",
                        delete_button: "Eliminar",
                        deleting_button: "Eliminando...",
                        delete_confirm: "¿Estás seguro de que deseas eliminar este evento?",
                        delete_success_title: "Éxito",
                        delete_success_content: "Evento eliminado correctamente.",
                        activate_button: "Activar",
                        deactivate_button: "Desactivar",
                        activate_confirm: "¿Estás seguro de que deseas activar este evento?",
                        deactivate_confirm: "¿Estás seguro de que deseas desactivar este evento?",
                        toggle_success_title: "Éxito",
                        toggle_success_content: "Estado del evento actualizado correctamente.",
                        columns: {
                            name: "Nombre",
                            description: "Descripción",
                            date: "Fecha",
                            duration: "Duración",
                            timezone: "Zona horaria",
                            status: "Estado",
                            actions: "Acciones",
                            manage_prices: "Gestionar precios",
                        }
                    }
                },
                subscription_plans: {
                    title: "Planes de suscripción",
                    description: "Crea y gestiona los planes de suscripción del catálogo.",
                    new_plan_button: "Nuevo plan",
                    messages: {
                        success_title: "Éxito",
                        success_content: "Plan de suscripción creado correctamente.",
                        error_title: "Error"
                    },
                    activation_modal: {
                        activate_title: "Confirmar activación",
                        deactivate_title: "Confirmar desactivación",
                        cancel_button: "Cancelar",
                    },
                    edit_modal: {
                        title: "Editar plan de suscripción",
                        submit_button: "Guardar cambios",
                        submitting_button: "Guardando...",
                        cancel_button: "Cancelar",
                        success_title: "Éxito",
                        success_content: "Plan de suscripción actualizado correctamente.",
                    },
                    status: {
                        active: "Activo",
                        inactive: "Inactivo"
                    },
                    form: {
                        title: "Crear plan de suscripción",
                        name_label: "Nombre",
                        description_label: "Descripción",
                        price_label: "Precio",
                        currency_label: "Moneda",
                        currency_placeholder: "Selecciona una moneda",
                        billing_interval_label: "Intervalo de facturación",
                        includes_full_catalog_label: "Incluye acceso al catálogo completo",
                        cancel_button: "Cancelar",
                        price_preview: "Precio",
                        sections: {
                            details: "Detalles del plan",
                            pricing: "Precio y facturación",
                        },
                        submit_button: "Crear plan",
                        submitting_button: "Creando...",
                        intervals: {
                            monthly: "Mensual",
                            yearly: "Anual"
                        }
                    },
                    list: {
                        title: "Listado de planes de suscripción",
                        description: "Gestiona los planes de suscripción disponibles y sus precios.",
                        empty: "No hay planes de suscripción disponibles.",
                        loading: "Cargando planes de suscripción...",
                        edit_button: "Editar",
                        activate_button: "Activar",
                        deactivate_button: "Desactivar",
                        activate_confirm: "¿Estás seguro de que deseas activar este plan de suscripción?",
                        deactivate_confirm: "¿Estás seguro de que deseas desactivar este plan de suscripción?",
                        toggle_success_title: "Éxito",
                        toggle_success_content: "Estado del plan de suscripción actualizado correctamente.",
                        yes: "Sí",
                        no: "No",
                        columns: {
                            name: "Nombre",
                            description: "Descripción",
                            includes_full_catalog: "Catálogo completo",
                            status: "Estado",
                            created: "Fecha",
                            actions: "Acciones",
                            manage_prices: "Gestionar precios",
                        }
                    }
                },
                users: {
                    title: "Administrar usuarios",
                    description: "Consulta los usuarios registrados y gestiona sus suscripciones.",
                    list_title: "Listado de usuarios",
                    list_description: "Revisa el estado de suscripción y pedidos de cada usuario.",
                    search_placeholder: "Buscar por nombre, apellidos o email...",
                    search_label: "Buscar usuarios",
                    clear_search: "Limpiar búsqueda",
                    loading: "Cargando usuarios...",
                    loading_more: "Cargando...",
                    empty: "No hay usuarios disponibles.",
                    empty_search: "No se encontraron usuarios para tu búsqueda.",
                    load_more: "Cargar más",
                    no_subscription: "Sin suscripción",
                    subscription_loading: "Cargando...",
                    subscription_load_error: "Error al cargar suscripción: {{error}}",
                    list_error: "No se pudo cargar la lista de usuarios: {{error}}",
                    invalid_cursor: "La sesión de paginación expiró. Vuelve a la primera página para continuar.",
                    restart_from_first_page: "Volver a la primera página",
                    update_error: "No se pudo guardar la suscripción: {{error}}",
                    edit_subscription: "Gestionar suscripción",
                    messages: {
                        success_title: "Éxito",
                        success: "Suscripción actualizada correctamente.",
                        error_title: "Error",
                    },
                    columns: {
                        id: "ID",
                        name: "Nombre",
                        last_name: "Apellido",
                        email: "Email",
                        start_date: "Fecha de inicio",
                        subscription_status: "Suscripción",
                        end_date: "Fecha de fin",
                        order_status: "Estado del pedido",
                        actions: "Acciones",
                    },
                    subscription_status: {
                        created: "Creada",
                        active: "Activa",
                        toBeCancelled: "Pendiente de cancelación",
                        cancelled: "Cancelada",
                        inactive: "Inactiva",
                        trailing: "En periodo de prueba",
                    },
                    order_status: {
                        draft: "Borrador",
                        pendingPayment: "Pago pendiente",
                        Paid: "Pagado",
                        PartiallyRefunded: "Reembolsado parcialmente",
                        Refunded: "Reembolsado",
                        Failed: "Fallido",
                        Cancelled: "Cancelado",
                    },
                    edit_modal: {
                        title: "Gestionar suscripción de {{name}}",
                        loading_details: "Cargando detalles de la suscripción...",
                        summary_title: "Detalles actuales",
                        start_date: "Fecha de inicio",
                        current_end_date: "Fecha de fin actual",
                        load_error: "No se pudieron cargar los detalles de la suscripción: {{error}}",
                        end_date: "Fecha de fin",
                        end_date_hint: "Déjala igual para conservarla; vacía no elimina la fecha actual.",
                        subscription_status: "Estado de suscripción",
                        order_status: "Estado del pedido",
                        stripe_notice: "Los cambios se guardan en DynamoDB y no se sincronizan con Stripe. Los eventos de Stripe pueden sobrescribirlos.",
                        cancel: "Cancelar",
                        save: "Guardar cambios",
                        saving: "Guardando...",
                    },
                },
                therapists: {
                    title: "Administrar terapeutas",
                    description: "Gestiona aqui los terapeutas registrados en el sistema.",
                    list_title: "Lista de terapeutas",
                    list_id: "Identificador",
                    list_name: "Nombre",
                    list_email: "Email",
                    list_role: "Rol",
                    list_actions: "Acciones",
                    list_timezone: "Zona horaria",
                    options: {
                        delete: "Eliminar",
                        edit: "Editar"
                    },
                    form: {
                        title: "Agregar terapeuta",
                        description: "Agrega un nuevo terapeuta al sistema.",
                        name_label: "Nombre",
                        middle_name_label: "Primer apellido",
                        last_name_label: "Segundo apellido",
                        email_label: "Email",
                        phone_label: "Teléfono",
                        password_label: "Contraseña",
                        timezone_label: "Zona horaria",
                        cancel_button: "Cancelar",
                        sections: {
                            contact: "Contacto",
                            identity: "Datos personales",
                            timezone: "Zona horaria",
                        },
                        submit_button: "Crear Terapeuta",
                        submitting_button: "Creando..."
                    }
                },
            },
            register: {
                title: "Únete a VibraHeka",
                description: "Crea tu cuenta gratuita y empieza a disfrutar de tu espacio de calma y bienestar.",
                form: {
                    name_label: "Nombre",
                    middle_name_label: "Primer apellido",
                    last_name_label: "Segundo apellido",
                    email_label: "Correo electrónico",
                    password_label: "Contraseña",
                    password_confirmation_label: "Confirmar contraseña",
                    password_confirmation_help: "Repite la contraseña para confirmarla",
                    submit_button: "Crear mi cuenta",
                    submitting_button: "Creando cuenta..."
                }
            },
            registro_exitoso: {
                title: "¡Cuenta creada con éxito!",
                description: "Te hemos enviado un correo desde Comunidad VibraHeka con el enlace de verificación. Revisa tu bandeja de entrada para activar tu espacio.",
                back_to_login: "Ir a iniciar sesión"
            },
            cuenta_inactiva: {
                title: "Activa tu cuenta",
                description: "Tu cuenta todavía está pendiente de verificación. Busca el correo de Comunidad VibraHeka y pulsa en el enlace de confirmación.",
                resend_hint: "¿No encuentras el correo? Revisa tu carpeta de spam o solicita uno nuevo:",
                resend_button: "Reenviar enlace de confirmación",
                back_to_login: "Volver a iniciar sesión"
            },
            verification: {
                title: "Verificando tu cuenta",
                description: "Estamos confirmando tu acceso para que puedas entrar en tu espacio VibraHeka.",
                verifying: "Estamos verificando tu cuenta...",
                form: {
                    code_label: "Código de verificación",
                    code_help: "Introduce el código que te ha llegado a tu correo. Comprueba tu carpeta de spam si no lo recibes",
                    submit_button: "Verificar",
                    resend_button: "Reenviar código",
                    submitting_button: "Verificando..."
                }
            },
            login: {
                title: "Te damos la bienvenida",
                description: "Inicia sesión para acceder a tus encuentros en vivo, grabaciones y espacio personal.",
                form: {
                    email_label: "Correo electrónico",
                    email_help: "Usa el correo con el que creaste tu cuenta",
                    password_label: "Contraseña",
                    password_help: "Mantén tu contraseña siempre en privado",
                    forgot_password_link: "¿Olvidaste tu contraseña?",
                    submit_button: "Iniciar sesión",
                    submitting_button: "Accediendo..."
                }
            },
            forgot_password: {
                title: "Recupera tu acceso",
                description: "Indícanos tu correo electrónico y te enviaremos las instrucciones para crear una nueva contraseña.",
                form: {
                    email_label: "Correo electrónico",
                    email_help: "El correo asociado a tu cuenta de VibraHeka",
                    submit_button: "Enviar instrucciones",
                    submitting_button: "Enviando...",
                    success_message: "Si existe una cuenta asociada al email, recibirás un correo con las instrucciones para recuperar tu contraseña.",
                    back_to_login: "Volver a iniciar sesión"
                }
            },
            reset_password: {
                title: "Restablece tu contraseña",
                description: "Define una nueva contraseña para recuperar el acceso a tu cuenta.",
                form: {
                    password_label: "Nueva contraseña",
                    password_help: "Debe tener al menos 6 caracteres",
                    password_confirmation_label: "Confirmar nueva contraseña",
                    password_confirmation_help: "Repite la nueva contraseña",
                    submit_button: "Guardar nueva contraseña",
                    submitting_button: "Guardando...",
                    success_message: "Tu contraseña ha sido actualizada. Ya puedes iniciar sesión.",
                    back_to_login: "Ir a iniciar sesión"
                }
            },
            landing: {
                carmen_section: {
                    image_alt: "Carmen Martín, fundadora e impulsora de VibraHeka",
                    kicker: "Fundadora e impulsora de VibraHeka",
                    title: "Carmen Martín, el alma detrás de VibraHeka",
                    subtitle: "Creadora de VibraHeka y de la Fisioterapia Energética",
                    description: "VibraHeka nace de mi propia experiencia y de más de 7 años acompañando a cientos de personas. Todo lo que vives en la plataforma se sostiene en mis métodos y terapias corporales y energéticas para ayudarte a soltar tensiones, calmar la mente y recuperar tu equilibrio natural.",
                    cta: "Conoce a Carmen Martín"
                }
            },
            about_carmen: {
                hero: {
                    eyebrow: "Fundadora e impulsora de VibraHeka",
                    name: "Carmen Martín",
                    role: "Fundadora de VibraHeka · Terapeuta corporal y energética",
                    summary: "Creé VibraHeka para acercarte un camino real de calma, enfoque y bienestar a través de mis métodos y terapias corporales y energéticas: liberar bloqueos, aliviar el dolor físico y ayudarte a recuperar tu vitalidad desde la escucha profunda del cuerpo.",
                    image_alt: "Carmen Martín en el santuario luminoso de VibraHeka",
                    image_badge: "Fundadora de VibraHeka",
                    primary_cta: "Empezar 14 días gratis",
                    secondary_cta: "Explorar sus terapias ↓"
                },
                highlights: {
                    founder: "Fundadora e impulsora de VibraHeka",
                    creator: "Creadora de la Fisioterapia Energética",
                    experience: "Más de 7 años de experiencia"
                },
                story: {
                    eyebrow: "La historia detrás de VibraHeka",
                    title: "Escuchar el cuerpo para volver a fluir",
                    subtitle: "De un giro vital de 180 grados a crear la Fisioterapia Energética y dar vida a VibraHeka",
                    image_alt: "Retrato editorial de Carmen Martín, terapeuta corporal y energética",
                    paragraphs: {
                        p1: "Hace unos años tuve un cambio en mi vida de 180 grados. Me sentía frustrada, incomprendida, perdida y bloqueada, pero algo dentro de mí sabía que tenía que encontrarme a mí misma.",
                        p2: "Durante ese camino de transformación me formé en Nutrición, Reiki, Sanación Energética y Biodinámica, y creé una terapia única que une lo físico y lo energético: la Fisioterapia Energética.",
                        p3: "Con más de 7 años de experiencia acompañando a cientos de personas, impulsé VibraHeka como el refugio donde aplico mis métodos y terapias para que puedas soltar tensión, escuchar lo que tu cuerpo comunica y recuperar tu equilibrio natural en el día a día."
                    },
                    approach: {
                        p1: "Acompaño a las personas a liberar bloqueos energéticos, aliviar el dolor físico y recuperar su vitalidad desde una mirada corporal y energética.",
                        p2: "Mi trabajo parte de una escucha profunda del cuerpo, los fluidos y la energía que los habita, permitiendo que las emociones encuentren espacio para transformarse.",
                        p3: "En cada sesión te acompaño desde la presencia para que lo estancado vuelva a fluir y puedas sentirte más ligera, más conectada y más tú."
                    },
                    quote: "Cuando la energía fluye, el cuerpo recuerda su propio equilibrio."
                },
                video: {
                    aria_label: "Presentación en vídeo de Carmen Martín",
                    eyebrow: "En primera persona",
                    title: "Conoce su voz y su mirada",
                    subtitle: "Así es como Carmen impulsa cada proceso en VibraHeka a través de su método"
                },
                therapies: {
                    eyebrow: "El método que da vida a VibraHeka",
                    title: "Mis métodos y terapias",
                    subtitle: "La base sobre la que construyo cada sesión, directo y programa de acompañamiento en VibraHeka:",
                    banner_kicker: "El método de Carmen",
                    banner_title: "Así logramos los objetivos de bienestar de VibraHeka",
                    banner_text: "Cada propuesta dentro de VibraHeka nace de mis propias terapias: presencia terapéutica, trabajo corporal consciente y armonización energética para liberar tensiones acumuladas y sostener tu equilibrio en el día a día.",
                    banner_image_alt: "Sesión terapéutica corporal y energética guiada por Carmen Martín",
                    benefits_label: "Beneficios principales",
                    duration_label: "Duración aproximada: {{duration}}",
                    fisioterapia_energetica: {
                        title: "Fisioterapia Energética",
                        paragraphs: {
                            p1: "Terapia que combina sanación energética y biodinámica para trabajar con los ritmos y la energía natural del cuerpo, liberando bloqueos y tensiones.",
                            p2: "Se enfoca en relajar tensiones físicas como espalda, cervicales, piernas, hombros, manos o brazos, y en restablecer la armonía entre cuerpo y mente."
                        },
                        benefits: {
                            b1: "Liberación de tensiones físicas y musculares.",
                            b2: "Recuperación del flujo energético y mayor vitalidad.",
                            b3: "Armonía física, emocional y espiritual de forma progresiva."
                        },
                        duration: "60 minutos"
                    },
                    pendulo_hebreo: {
                        title: "Péndulo Hebreo",
                        paragraphs: {
                            p1: "Técnica que utiliza un péndulo y un idioma sagrado de símbolos para armonizar la energía del cuerpo y de los chakras.",
                            p2: "Ayuda a desbloquear información energética antes de que se manifieste como enfermedad y está especialmente indicada en momentos de cansancio, estrés, insomnio, ansiedad o desequilibrio energético."
                        },
                        benefits: {
                            b1: "Limpieza profunda del aura y equilibrio de chakras.",
                            b2: "Alivio del agotamiento físico y mental.",
                            b3: "Mayor bienestar, armonía emocional y conexión con tu esencia."
                        },
                        duration: "60 minutos"
                    },
                    reiki_qi_gong: {
                        title: "Reiki Qi Gong",
                        paragraphs: {
                            p1: "Terapia que combina Reiki Usui con meridianos y puntos de acupuntura para desbloquear la energía del cuerpo y equilibrar los chakras.",
                            p2: "Está dirigida a quienes buscan relajación, equilibrio emocional, energía renovada y bienestar integral, especialmente en momentos de estrés, cansancio o desarmonía."
                        },
                        benefits: {
                            b1: "Reducción del estrés y sensación profunda de paz.",
                            b2: "Mayor vitalidad, claridad mental y energía renovada.",
                            b3: "Armonización de emociones, chakras y órganos."
                        },
                        duration: "60 minutos"
                    }
                },
                cta: {
                    eyebrow: "Empieza tu proceso con Carmen",
                    title: "Vive el método de Carmen dentro de VibraHeka",
                    subtitle: "Accede a mis sesiones en directo, grabaciones y acompañamiento en VibraHeka con 14 días gratuitos.",
                    primary_cta: "Empezar 14 días gratis",
                    secondary_cta: "Ver agenda de actividades en directo"
                }
            }
        }
    }
}
