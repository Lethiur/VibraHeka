import { createContext } from "react";
import addAttachmentToTemplateUseCase from "@emails/Admin/Composition/AddAttachmentToTemplateComposition";

const addAttachmentToTemplateContext = createContext(addAttachmentToTemplateUseCase);

export default addAttachmentToTemplateContext;