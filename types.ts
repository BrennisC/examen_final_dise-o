export type View = 'DASHBOARD' | 'AGENDA' | 'PATIENTS' | 'PATIENT_FILE' | 'REGISTRATION' | 'CONSULTATION' | 'BILLING' | 'INVENTORY' | 'CLIENT_PORTAL';

export type Role = 'ADMIN' | 'VET' | 'RECEPTIONIST' | 'CLIENT';

export interface MedicalRecord {
  id: string;
  date: string;
  diagnosis: string;
  treatment: string;
  vetName: string;
  notes: string;
}

export interface Patient {
  id: string;
  name: string;
  species: 'Dog' | 'Cat' | 'Bird' | 'Other';
  breed: string;
  age: number;
  weight: number;
  gender: 'Male' | 'Female';
  ownerName: string;
  ownerPhone: string;
  email: string;
  photoUrl: string;
  allergies: string[];
  lastVisit?: string;
  medicalHistory: MedicalRecord[];
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  type: 'Checkup' | 'Surgery' | 'Vaccine' | 'Emergency';
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'In Progress';
  vetName: string;
  notes?: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Medicine' | 'Food' | 'Accessory' | 'Supply' | 'Service';
  stock: number;
  price: number;
  expiryDate?: string;
  status: 'OK' | 'LOW' | 'EXPIRED';
}

export interface InvoiceItem {
  id: string;
  productId: string;
  description: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Invoice {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'Paid' | 'Pending';
}