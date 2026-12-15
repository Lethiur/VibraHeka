import { createContext } from "react";
import { getAdminUsersPageUseCase } from "@users/Domain/Composition/AdminUsersComposition";
import IGetAdminUsersPageUseCase from "@users/Application/UseCases/GetAdminUsersPage/IGetAdminUsersPageUseCase";

const AdminUsersContext = createContext<IGetAdminUsersPageUseCase>(getAdminUsersPageUseCase);

export default AdminUsersContext;
