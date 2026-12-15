import { BundleComponentEntity } from "@catalog/Domain/Entities/BundleComponentEntity";

export interface UpdateBundleEntity {
  BundleID: string;
  Name: string;
  Description: string;
  Components: BundleComponentEntity[];
}
