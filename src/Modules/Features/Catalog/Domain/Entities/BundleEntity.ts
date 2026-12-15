import { BundleComponentEntity } from "@catalog/Domain/Entities/BundleComponentEntity";

export interface BundleEntity {
  BundleID: string;
  Name: string;
  Description: string;
  IsActive: boolean;
  Components: BundleComponentEntity[];
  CreatedAt?: string;
  LastUpdatedAt?: string;
}
