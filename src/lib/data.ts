// This file defines the data structures for the application.
// In a real application, this data would come from a database.

export type Business = {
  id: string;
  name: string;
  category: string;
  contact: string;
  created_at: string;
  website: string;
  status: 'Active' | 'Inactive';
  description: string;
};

export type Client = {
  id: string;
  created_at: string;
  name: string;
  email: string;
  phone: string;
  status: 'Interested' | 'Not Interested' | 'Neutral';
  notes: string;
  requirements: string;
};

export type Service = {
  id: string;
  created_at: string;
  name: string;
  description: string;
  price: number;
  category: string;
  duration: string;
};

// Mock data is removed as we are now using Supabase.
export const businesses: Business[] = [];
export const clients: Client[] = [];
export const services: Service[] = [];
