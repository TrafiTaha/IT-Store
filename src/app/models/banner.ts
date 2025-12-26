export interface Banner {
  _id?: string;
  title: string;
  subtitle?: string;
  description?: string;
  backgroundImage: string;
  buttonText?: string;
  buttonLink?: string;
  videoLink?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
