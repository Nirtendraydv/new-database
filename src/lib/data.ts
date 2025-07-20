// This file defines the data structures for the application.
// In a real application, this data would come from a database.

export type Business = {
  id: string;
  name: string;
  category: string;
  email: string;
  phone: string;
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
  availability: string;
  target_audience: string;
  prerequisites: string;
  service_location: string;
  is_featured: boolean;
};

export type Product = {
  id: string;
  created_at: string;
  name: string;
  description: string;
  price: number;
  sku: string;
  stock_quantity: number;
  supplier: string;
  category: string;
};
