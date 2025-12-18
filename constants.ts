import { Patient, Appointment, Product } from './types';

export const MOCK_PATIENTS: Patient[] = [
  {
    id: 'p1',
    name: 'Max',
    species: 'Dog',
    breed: 'Golden Retriever',
    age: 4,
    weight: 32,
    gender: 'Male',
    ownerName: 'Alice Johnson',
    ownerPhone: '555-0101',
    email: 'alice@example.com',
    photoUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=200&q=80',
    allergies: ['Chicken', 'Pollen'],
    lastVisit: '2023-10-15',
    medicalHistory: [
        { id: 'h1', date: '2023-10-15', diagnosis: 'Skin Infection', treatment: 'Antibiotics', vetName: 'Dr. House', notes: 'Responding well.' }
    ]
  },
  {
    id: 'p2',
    name: 'Luna',
    species: 'Cat',
    breed: 'Siamese',
    age: 2,
    weight: 4.5,
    gender: 'Female',
    ownerName: 'Bob Smith',
    ownerPhone: '555-0102',
    email: 'bob@example.com',
    photoUrl: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=200&q=80',
    allergies: [],
    lastVisit: '2023-11-20',
    medicalHistory: []
  },
  {
    id: 'p3',
    name: 'Rocky',
    species: 'Dog',
    breed: 'Bulldog',
    age: 6,
    weight: 25,
    gender: 'Male',
    ownerName: 'Charlie Brown',
    ownerPhone: '555-0103',
    email: 'charlie@example.com',
    photoUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=200&q=80',
    allergies: ['Penicillin'],
    lastVisit: '2023-12-05',
    medicalHistory: []
  }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 'a1',
    patientId: 'p1',
    patientName: 'Max',
    type: 'Checkup',
    date: new Date().toISOString().split('T')[0],
    time: '09:00',
    status: 'Scheduled',
    vetName: 'Dr. House'
  },
  {
    id: 'a2',
    patientId: 'p2',
    patientName: 'Luna',
    type: 'Vaccine',
    date: new Date().toISOString().split('T')[0],
    time: '10:30',
    status: 'In Progress',
    vetName: 'Dr. Wilson'
  },
  {
    id: 'a3',
    patientId: 'p3',
    patientName: 'Rocky',
    type: 'Surgery',
    date: new Date().toISOString().split('T')[0],
    time: '14:00',
    status: 'Scheduled',
    vetName: 'Dr. Cuddy'
  }
];

export const MOCK_INVENTORY: Product[] = [
  { id: 'inv1', name: 'Amoxicillin 250mg', category: 'Medicine', stock: 150, price: 15.00, expiryDate: '2024-12-01', status: 'OK' },
  { id: 'inv2', name: 'Rabies Vaccine', category: 'Medicine', stock: 5, price: 35.00, expiryDate: '2024-06-15', status: 'LOW' },
  { id: 'inv3', name: 'Premium Dog Food 10kg', category: 'Food', stock: 20, price: 65.00, expiryDate: '2024-08-10', status: 'OK' },
  { id: 'inv4', name: 'Surgical Gloves', category: 'Supply', stock: 0, price: 5.00, expiryDate: '2025-01-01', status: 'LOW' },
  { id: 'inv5', name: 'Cat Nip', category: 'Accessory', stock: 50, price: 8.50, expiryDate: '2024-09-01', status: 'OK' },
  { id: 'svc1', name: 'General Consultation', category: 'Service', stock: 999, price: 50.00, status: 'OK' },
  { id: 'svc2', name: 'Nail Trimming', category: 'Service', stock: 999, price: 15.00, status: 'OK' },
];