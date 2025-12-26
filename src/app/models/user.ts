export enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}

export enum SocialProvider {
  LOCAL = 'local',
  GOOGLE = 'google',
  FACEBOOK = 'facebook'
}

export interface User {
  _id?: string;
  name: string;
  email: string;
  password?: string;
  role?: UserRole;
  avatar?: string;
  provider?: SocialProvider;
  providerId?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}
