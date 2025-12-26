export interface Stat {
  label: string;
  value: string | number;
  percentage?: number;
}

export interface About {
  _id?: string;
  title: string;
  subtitle?: string;
  description: string;
  mission?: string;
  vision?: string;
  image?: string;
  stats?: Stat[];
  features?: string[];
  createdAt?: Date;
  updatedAt?: Date;
}
