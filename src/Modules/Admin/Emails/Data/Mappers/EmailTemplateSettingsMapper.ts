import { EmailTemplateForAction } from "@admin/emailTemplates/Domain/Models/EmailTemplateForAction";
import { ActionType } from "@admin/emailTemplates/Domain/Models/ActionType";
import {
  GetTemplateResponseTemplateListInner,
  GetTemplateResponseTemplateListInnerActionTypeEnum,
  UpdateTemplateForActionRequest,
  UpdateTemplateForActionRequestActionTypeEnum,
} from "@/Generated/api/settings";

export default class EmailTemplateSettingsMapper {
  private mapApiActionTypeToDomain(actionType?: GetTemplateResponseTemplateListInnerActionTypeEnum): ActionType {
    switch (actionType) {
      case GetTemplateResponseTemplateListInnerActionTypeEnum.UserRegistered:
        return ActionType.USER_REGISTERED;
      case GetTemplateResponseTemplateListInnerActionTypeEnum.UserVerification:
        return ActionType.USER_VERIFICATION;
      case GetTemplateResponseTemplateListInnerActionTypeEnum.RequestVerificationCode:
        return ActionType.REQUEST_VERIFICATION_CODE;
      case GetTemplateResponseTemplateListInnerActionTypeEnum.PasswordReset:
        return ActionType.PASSWORD_RESET;
      case GetTemplateResponseTemplateListInnerActionTypeEnum.SubscriptionThankYou:
        return ActionType.SUBSCRIPTION_THANK_YOU;
      case GetTemplateResponseTemplateListInnerActionTypeEnum.TrialEndingSoon:
        return ActionType.TRIAL_ENDING_SOON;
      case GetTemplateResponseTemplateListInnerActionTypeEnum.PasswordChanged:
        return ActionType.PASSWORD_CHANGED;
      case GetTemplateResponseTemplateListInnerActionTypeEnum.SubscriptionCancelled:
        return ActionType.SUBSCRIPTION_CANCELLED;
      case GetTemplateResponseTemplateListInnerActionTypeEnum.SubscriptionReactivated:
        return ActionType.SUBSCRIPTION_REACTIVATED;
      case GetTemplateResponseTemplateListInnerActionTypeEnum.ForgotPasswordCompleted:
        return ActionType.FORGOT_PASSWORD_COMPLETED;
      default:
        return ActionType.USER_REGISTERED;
    }
  }

  private mapDomainActionTypeToApi(actionType: ActionType): UpdateTemplateForActionRequestActionTypeEnum {
    switch (actionType) {
      case ActionType.USER_REGISTERED:
        return UpdateTemplateForActionRequestActionTypeEnum.UserRegistered;
      case ActionType.USER_VERIFICATION:
        return UpdateTemplateForActionRequestActionTypeEnum.UserVerification;
      case ActionType.REQUEST_VERIFICATION_CODE:
        return UpdateTemplateForActionRequestActionTypeEnum.RequestVerificationCode;
      case ActionType.PASSWORD_RESET:
        return UpdateTemplateForActionRequestActionTypeEnum.PasswordReset;
      case ActionType.SUBSCRIPTION_THANK_YOU:
        return UpdateTemplateForActionRequestActionTypeEnum.SubscriptionThankYou;
      case ActionType.TRIAL_ENDING_SOON:
        return UpdateTemplateForActionRequestActionTypeEnum.TrialEndingSoon;
      case ActionType.PASSWORD_CHANGED:
        return UpdateTemplateForActionRequestActionTypeEnum.PasswordChanged;
      case ActionType.SUBSCRIPTION_CANCELLED:
        return UpdateTemplateForActionRequestActionTypeEnum.SubscriptionCancelled;
      case ActionType.SUBSCRIPTION_REACTIVATED:
        return UpdateTemplateForActionRequestActionTypeEnum.SubscriptionReactivated;
      case ActionType.FORGOT_PASSWORD_COMPLETED:
        return UpdateTemplateForActionRequestActionTypeEnum.ForgotPasswordCompleted;
    }
  }

  public ToDomain(dto: GetTemplateResponseTemplateListInner): EmailTemplateForAction {
    return {
      TemplateID: dto.id ?? "",
      ActionType: this.mapApiActionTypeToDomain(dto.actionType),
    };
  }

  public ToUpdateRequest(entity: EmailTemplateForAction): UpdateTemplateForActionRequest {
    return {
      actionType: this.mapDomainActionTypeToApi(entity.ActionType),
      templateId: entity.TemplateID,
    };
  }
}
