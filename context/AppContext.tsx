import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Patient, Appointment, Product, Invoice } from '../types';
import { MOCK_PATIENTS, MOCK_APPOINTMENTS, MOCK_INVENTORY } from '../constants';

interface AppContextType {
  patients: Patient[];
  appointments: Appointment[];
  inventory: Product[];
  invoices: Invoice[];
  addPatient: (patient: Patient) => void;
  updatePatient: (id: string, data: Partial<Patient>) => void;
  addAppointment: (appt: Appointment) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  addInvoice: (invoice: Invoice) => void;
  updateStock: (productId: string, quantityChange: number) => void;
  getLowStockItems: () => Product[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [inventory, setInventory] = useState<Product[]>(MOCK_INVENTORY);
  const [invoices, setInvoices] = useState<Invoice[]>([]);

  const addPatient = (patient: Patient) => {
    setPatients(prev => [patient, ...prev]);
  };

  const updatePatient = (id: string, data: Partial<Patient>) => {
    setPatients(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  };

  const addAppointment = (appt: Appointment) => {
    setAppointments(prev => [...prev, appt]);
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
  };

  const addInvoice = (invoice: Invoice) => {
    setInvoices(prev => [invoice, ...prev]);
  };

  const updateStock = (productId: string, quantityChange: number) => {
    setInventory(prev => prev.map(p => {
        if (p.id === productId) {
            const newStock = p.stock + quantityChange;
            // Simple logic to update status based on stock
            let status: Product['status'] = p.status;
            if (newStock <= 0) status = 'LOW'; // Or EXPIRED if we had date logic
            else if (newStock < 10) status = 'LOW';
            else status = 'OK';
            
            return { ...p, stock: newStock, status };
        }
        return p;
    }));
  };

  const getLowStockItems = () => {
      return inventory.filter(i => i.status === 'LOW' || i.stock === 0);
  };

  return (
    <AppContext.Provider value={{
      patients,
      appointments,
      inventory,
      invoices,
      addPatient,
      updatePatient,
      addAppointment,
      updateAppointmentStatus,
      addInvoice,
      updateStock,
      getLowStockItems
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};