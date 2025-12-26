export interface Portfolio {
  _id?: string;
  title: string;
  category: string;
  image: string;
  description?: string;
  client?: string;
  completionDate?: Date;
  technologies?: string[];
  link?: string;
  order?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
