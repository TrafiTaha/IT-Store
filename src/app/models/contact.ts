export enum ContactStatus {
  NEW = 'new',
  READ = 'read',
  REPLIED = 'replied',
  ARCHIVED = 'archived'
}

export interface Contact {
  _id?: string;
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
  status?: ContactStatus;
  createdAt?: Date;
  updatedAt?: Date;
}
