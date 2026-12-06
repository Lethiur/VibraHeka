import { BundleComponentEntity } from "@catalog/Domain/Entities/BundleComponentEntity";

export interface CreateBundleEntity {
  Name: string;
  Price: number;
  Currency: string;
  Components: BundleComponentEntity[];
}
