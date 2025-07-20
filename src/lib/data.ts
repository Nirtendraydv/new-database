export const businesses = [
  {
    id: '1',
    name: 'Innovate Inc.',
    category: 'IT',
    contact: 'contact@innovate.com',
    joinedDate: '2023-01-15',
  },
  {
    id: '2',
    name: 'Gourmet Grill',
    category: 'Restaurant',
    contact: 'hello@gourmetgrill.com',
    joinedDate: '2023-03-22',
  },
  {
    id: '3',
    name: 'StyleSavvy Boutique',
    category: 'Retail',
    contact: 'support@stylesavvy.com',
    joinedDate: '2023-05-10',
  },
  {
    id: '4',
    name: 'Quantum Solutions',
    category: 'Consulting',
    contact: 'info@quantum.com',
    joinedDate: '2023-06-01',
  },
    {
    id: '5',
    name: 'Pixel Perfect Designs',
    category: 'IT',
    contact: 'designs@pixelperfect.com',
    joinedDate: '2023-08-19',
  },
];

export const clients = [
  {
    id: 'cl1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '123-456-7890',
  },
  {
    id: 'cl2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    phone: '234-567-8901',
  },
  {
    id: 'cl3',
    name: 'Acme Corporation',
    email: 'contact@acme.com',
    phone: '345-678-9012',
  },
    {
    id: 'cl4',
    name: 'Stark Industries',
    email: 'tony@stark.com',
    phone: '456-789-0123',
  },
];

export const services = [
  {
    id: 's1',
    name: 'SEO Optimization',
    description: 'Improve your search engine rankings.',
  },
  {
    id: 's2',
    name: 'Social Media Marketing',
    description: 'Manage and grow your social media presence.',
  },
  {
    id: 's3',
    name: 'Express Delivery',
    description: 'Fast and reliable delivery services.',
  },
  {
    id: 's4',
    name: 'Business Consulting',
    description: 'Strategic advice to help your business grow.',
  },
    {
    id: 's5',
    name: 'Cloud Solutions',
    description: 'Scalable and secure cloud infrastructure.',
  },
];

export type Business = typeof businesses[0];
export type Client = typeof clients[0];
export type Service = typeof services[0];
