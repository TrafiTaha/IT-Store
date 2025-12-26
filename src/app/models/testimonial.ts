export interface Testimonial {
  _id?: string;
  name: string;
  position?: string;
  company?: string;
  image?: string;
  quote: string;
  rating?: number;
  order?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
