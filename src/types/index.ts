export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

export interface DemoBookingData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  image?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  challenge: string;
  solution: string;
  benefits: string[];
  icon?: string;
}
