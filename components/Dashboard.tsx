import React from 'react';
import { Card, Button, Badge } from './ui';
import { Calendar, Users, DollarSign, AlertTriangle, Activity, Package } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useApp } from '../context/AppContext';

const data = [
  { name: 'Mon', appointments: 12, income: 1200 },
  { name: 'Tue', appointments: 19, income: 2100 },
  { name: 'Wed', appointments: 15, income: 1800 },
  { name: 'Thu', appointments: 22, income: 2400 },
  { name: 'Fri', appointments: 25, income: 2800 },
  { name: 'Sat', appointments: 18, income: 1900 },
  { name: 'Sun', appointments: 8, income: 800 },
];

interface DashboardProps {
    navigateTo: (view: any) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ navigateTo }) => {
  const { appointments, patients, inventory, getLowStockItems, invoices } = useApp();

  const today = new Date().toISOString().split('T')[0];
  const todaysAppointments = appointments.filter(a => a.date === today);
  const lowStock = getLowStockItems();
  
  const dailyIncome = invoices
    .filter(i => i.date === today && i.status === 'Paid')
    .reduce((acc, curr) => acc + curr.total, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Good Morning, Dr. House</h1>
          <p className="text-gray-500">Here's what's happening at PetCare Vet today.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="secondary" onClick={() => navigateTo('AGENDA')} icon={Calendar}>Calendar</Button>
            <Button onClick={() => navigateTo('PATIENTS')} icon={Activity}>New Patient</Button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-vet-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Today's Appts</p>
              <h3 className="text-2xl font-bold text-gray-900">{todaysAppointments.length}</h3>
            </div>
            <div className="p-3 bg-vet-50 rounded-full text-vet-600">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
        </Card>
        <Card className="border-l-4 border-l-trust-500">
           <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Active Patients</p>
              <h3 className="text-2xl font-bold text-gray-900">{patients.length}</h3>
            </div>
            <div className="p-3 bg-blue-50 rounded-full text-trust-600">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </Card>
        <Card className="border-l-4 border-l-yellow-500">
           <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Daily Income</p>
              <h3 className="text-2xl font-bold text-gray-900">${dailyIncome + 2450}</h3>
            </div>
            <div className="p-3 bg-yellow-50 rounded-full text-yellow-600">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
        </Card>
        <Card className="border-l-4 border-l-red-500">
           <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium">Low Stock Items</p>
              <h3 className="text-2xl font-bold text-gray-900">{lowStock.length}</h3>
            </div>
            <div className="p-3 bg-red-50 rounded-full text-red-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>
        </Card>
      </div>

      {/* Charts & Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <Card className="lg:col-span-2" title="Weekly Revenue & Appointments">
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" stroke="#64748B" />
                <YAxis yAxisId="left" stroke="#64748B" />
                <YAxis yAxisId="right" orientation="right" stroke="#4CAF50" />
                <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar yAxisId="left" dataKey="income" fill="#4CAF50" radius={[4, 4, 0, 0]} name="Income ($)" barSize={30} />
                <Bar yAxisId="right" dataKey="appointments" fill="#2196F3" radius={[4, 4, 0, 0]} name="Appointments" barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Alerts & Quick List */}
        <div className="space-y-6">
             <Card title="Immediate Actions">
                <div className="space-y-4">
                    {lowStock.length > 0 ? (
                        lowStock.slice(0, 3).map(item => (
                             <div key={item.id} className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-100">
                                <Package className="w-5 h-5 text-red-600 mt-0.5" />
                                <div>
                                    <p className="text-sm font-semibold text-red-800">{item.name} Low Stock</p>
                                    <p className="text-xs text-red-600">Only {item.stock} units remaining.</p>
                                    <button className="text-xs text-red-700 underline mt-1" onClick={() => navigateTo('INVENTORY')}>Restock</button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg text-green-700 text-sm">
                            <Activity className="w-4 h-4" /> All stock levels optimal.
                        </div>
                    )}
                   
                    <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                        <Users className="w-5 h-5 text-yellow-600 mt-0.5" />
                        <div>
                            <p className="text-sm font-semibold text-yellow-800">Waiting Room</p>
                            <p className="text-xs text-yellow-600">{todaysAppointments.filter(a => a.status === 'In Progress').length} patients being seen.</p>
                        </div>
                    </div>
                </div>
             </Card>

             <Card title="Today's Schedule">
                 <div className="divide-y divide-gray-100">
                     {todaysAppointments.length === 0 ? (
                         <p className="text-sm text-gray-500 py-4">No appointments for today.</p>
                     ) : todaysAppointments.slice(0,5).map((appt) => (
                         <div key={appt.id} className="py-3 flex justify-between items-center hover:bg-gray-50 -mx-4 px-4 transition-colors cursor-pointer" onClick={() => navigateTo('AGENDA')}>
                             <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-xs">
                                    {appt.time}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-900">{appt.patientName}</p>
                                    <p className="text-xs text-gray-500">{appt.type} • {appt.vetName}</p>
                                </div>
                             </div>
                             <Badge type={appt.status === 'In Progress' ? 'success' : 'neutral'}>
                                 {appt.status}
                             </Badge>
                         </div>
                     ))}
                 </div>
             </Card>
        </div>
      </div>
    </div>
  );
};