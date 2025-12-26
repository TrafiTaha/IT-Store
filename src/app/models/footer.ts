export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

export interface FooterLink {
  text: string;
  url: string;
}

export interface Footer {
  _id?: string;
  logo?: string;
  description?: string;
  address?: string;
  email?: string;
  phone?: string;
  socialLinks?: SocialLink[];
  quickLinks?: FooterLink[];
  services?: FooterLink[];
  copyright?: string;
  createdAt?: Date;
  updatedAt?: Date;
}
