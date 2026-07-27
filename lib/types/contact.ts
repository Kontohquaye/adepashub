// lib/types/contact.ts

export interface Contact {
  _id?: string;

  address: string;

  phone: string;

  email: string;

  facebook?: string;

  instagram?: string;

  x?: string;

  youtube?: string;
}

export interface ContactMessage {
  _id?: string;

  name: string;

  email: string;

  subject?: string;

  message: string;

  read: boolean;

  submittedAt: string;
}
