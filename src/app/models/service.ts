export interface Service {
  _id?: string;
  title: string;
  icon: string;
  shortDescription: string;
  longDescription?: string;
  features?: string[];
  image?: string;
  order?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
