import React, { useState } from 'react';
import { Card, Button, Badge, Input, Select, Modal, Tabs } from './ui';
import { useApp } from '../context/AppContext';
import { Search, Plus, Phone, Mail, FileText, Syringe, History, DollarSign } from 'lucide-react';
import { Patient } from '../types';

export const Patients: React.FC<{ onSelectPatient: (p: Patient) => void }> = ({ onSelectPatient }) => {
    const { patients, addPatient } = useApp();
    const [viewMode, setViewMode] = useState<'LIST' | 'REGISTER' | 'DETAIL'>('LIST');
    const [activePatient, setActivePatient] = useState<Patient | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Registration Form State
    const [newPatient, setNewPatient] = useState<Partial<Patient>>({
        species: 'Dog',
        gender: 'Male',
        medicalHistory: [],
        allergies: []
    });

    const filteredPatients = patients.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.ownerName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleRegister = () => {
        if (!newPatient.name || !newPatient.ownerName) return;
        const p: Patient = {
            id: Math.random().toString(36).substr(2, 9),
            name: newPatient.name!,
            species: newPatient.species as any,
            breed: newPatient.breed || 'Unknown',
            age: newPatient.age || 0,
            weight: newPatient.weight || 0,
            gender: newPatient.gender as any,
            ownerName: newPatient.ownerName!,
            ownerPhone: newPatient.ownerPhone || '',
            email: newPatient.email || '',
            photoUrl: newPatient.photoUrl || `https://i.pravatar.cc/150?u=${Math.random()}`,
            allergies: newPatient.allergies || [],
            medicalHistory: [],
            lastVisit: new Date().toISOString().split('T')[0]
        };
        addPatient(p);
        setViewMode('LIST');
        setNewPatient({});
    };

    if (viewMode === 'REGISTER') {
        return (
            <div className="max-w-3xl mx-auto space-y-6">
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900">New Patient Registration</h2>
                    <Button variant="secondary" onClick={() => setViewMode('LIST')}>Cancel</Button>
                </div>
                <Card title="Owner Information">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="Owner Name" value={newPatient.ownerName || ''} onChange={e => setNewPatient({...newPatient, ownerName: e.target.value})} />
                        <Input label="Phone Number" value={newPatient.ownerPhone || ''} onChange={e => setNewPatient({...newPatient, ownerPhone: e.target.value})} />
                        <Input label="Email Address" type="email" className="md:col-span-2" value={newPatient.email || ''} onChange={e => setNewPatient({...newPatient, email: e.target.value})} />
                    </div>
                </Card>
                <Card title="Patient Information">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="Pet Name" value={newPatient.name || ''} onChange={e => setNewPatient({...newPatient, name: e.target.value})} />
                        <Select label="Species" value={newPatient.species} onChange={e => setNewPatient({...newPatient, species: e.target.value as any})}>
                            <option value="Dog">Dog</option>
                            <option value="Cat">Cat</option>
                            <option value="Bird">Bird</option>
                            <option value="Other">Other</option>
                        </Select>
                        <Input label="Breed" value={newPatient.breed || ''} onChange={e => setNewPatient({...newPatient, breed: e.target.value})} />
                         <div className="grid grid-cols-2 gap-4">
                            <Input label="Age (yrs)" type="number" value={newPatient.age || ''} onChange={e => setNewPatient({...newPatient, age: Number(e.target.value)})} />
                            <Input label="Weight (kg)" type="number" value={newPatient.weight || ''} onChange={e => setNewPatient({...newPatient, weight: Number(e.target.value)})} />
                         </div>
                         <Select label="Gender" value={newPatient.gender} onChange={e => setNewPatient({...newPatient, gender: e.target.value as any})}>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </Select>
                        <Input label="Allergies (comma separated)" onChange={e => setNewPatient({...newPatient, allergies: e.target.value.split(',')})} />
                        <div className="md:col-span-2">
                             <label className="block text-sm font-medium text-gray-700 mb-1">Photo URL</label>
                             <Input placeholder="https://..." value={newPatient.photoUrl || ''} onChange={e => setNewPatient({...newPatient, photoUrl: e.target.value})} />
                        </div>
                    </div>
                </Card>
                <div className="flex justify-end gap-3">
                     <Button size="lg" onClick={handleRegister}>Register Patient</Button>
                </div>
            </div>
        );
    }

    if (viewMode === 'DETAIL' && activePatient) {
        return <PatientDetail patient={activePatient} onBack={() => setViewMode('LIST')} onConsult={() => onSelectPatient(activePatient)} />;
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">Patients Directory</h1>
                <Button icon={Plus} onClick={() => setViewMode('REGISTER')}>New Patient</Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Search Bar */}
                <div className="md:col-span-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input 
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-vet-500"
                            placeholder="Search by pet name or owner..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {filteredPatients.map(patient => (
                    <Card key={patient.id} className="hover:shadow-md transition-shadow cursor-pointer" >
                        <div onClick={() => { setActivePatient(patient); setViewMode('DETAIL'); }}>
                            <div className="flex items-start gap-4">
                                <img src={patient.photoUrl} alt={patient.name} className="w-20 h-20 rounded-xl object-cover border border-gray-200" />
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900">{patient.name}</h3>
                                    <p className="text-gray-500 text-sm">{patient.breed} • {patient.age} yrs</p>
                                    <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                                        <UserIcon className="w-3 h-3" /> {patient.ownerName}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

const UserIcon = (props: any) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;

// Sub-component for Patient Detail View
const PatientDetail: React.FC<{ patient: Patient, onBack: () => void, onConsult: () => void }> = ({ patient, onBack, onConsult }) => {
    const [activeTab, setActiveTab] = useState('History');
    const { appointments, invoices } = useApp();

    const patientHistory = patient.medicalHistory || [];
    const patientAppts = appointments.filter(a => a.patientId === patient.id);
    const patientInvoices = invoices.filter(i => i.patientId === patient.id);

    return (
        <div className="space-y-6 animate-fade-in">
             <div className="flex items-center gap-4 mb-4">
                 <button onClick={onBack} className="text-gray-500 hover:text-gray-900 font-medium flex items-center gap-1">
                     <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6"/></svg> Back
                 </button>
             </div>

             <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 flex flex-col md:flex-row gap-8 items-start">
                 <img src={patient.photoUrl} className="w-32 h-32 rounded-2xl object-cover border-4 border-gray-50" />
                 <div className="flex-1">
                     <div className="flex justify-between items-start">
                         <div>
                             <h1 className="text-3xl font-bold text-gray-900">{patient.name}</h1>
                             <p className="text-lg text-gray-500">{patient.species} • {patient.breed}</p>
                         </div>
                         <Button onClick={onConsult} icon={FileText}>Start Consultation</Button>
                     </div>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                         <div className="p-3 bg-gray-50 rounded-lg">
                             <p className="text-xs text-gray-500 uppercase">Age</p>
                             <p className="font-semibold">{patient.age} Years</p>
                         </div>
                         <div className="p-3 bg-gray-50 rounded-lg">
                             <p className="text-xs text-gray-500 uppercase">Weight</p>
                             <p className="font-semibold">{patient.weight} kg</p>
                         </div>
                         <div className="p-3 bg-gray-50 rounded-lg">
                             <p className="text-xs text-gray-500 uppercase">Sex</p>
                             <p className="font-semibold">{patient.gender}</p>
                         </div>
                          <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                             <p className="text-xs text-red-500 uppercase">Allergies</p>
                             <p className="font-semibold text-red-700">{patient.allergies.length > 0 ? patient.allergies.join(', ') : 'None'}</p>
                         </div>
                     </div>
                 </div>
             </div>

             <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 min-h-[400px]">
                 <Tabs tabs={['History', 'Treatments', 'Vaccines', 'Invoices']} activeTab={activeTab} onChange={setActiveTab} />
                 
                 {activeTab === 'History' && (
                     <div className="space-y-6">
                        {patientHistory.length === 0 ? (
                            <p className="text-gray-500 italic">No medical history recorded.</p>
                        ) : patientHistory.map(h => (
                            <div key={h.id} className="flex gap-4">
                                <div className="flex flex-col items-center">
                                    <div className="w-2 h-2 bg-gray-300 rounded-full my-2"></div>
                                    <div className="w-0.5 h-full bg-gray-100"></div>
                                </div>
                                <div className="pb-8">
                                    <p className="text-sm text-gray-500">{h.date}</p>
                                    <h4 className="font-bold text-gray-900">{h.diagnosis}</h4>
                                    <p className="text-gray-600 mt-1">{h.notes}</p>
                                    <div className="mt-2 text-xs bg-blue-50 text-blue-700 inline-block px-2 py-1 rounded">
                                        Dr. {h.vetName}
                                    </div>
                                </div>
                            </div>
                        ))}
                        {/* Mocking recent activity from appointments if history is empty */}
                         {patientHistory.length === 0 && patientAppts.map(a => (
                             <div key={a.id} className="flex gap-4">
                                 <div className="text-gray-400 w-24 text-sm">{a.date}</div>
                                 <div>
                                     <p className="font-bold text-gray-800">{a.type}</p>
                                     <p className="text-sm text-gray-500">Status: {a.status}</p>
                                 </div>
                             </div>
                         ))}
                     </div>
                 )}

                 {activeTab === 'Invoices' && (
                     <table className="w-full text-left text-sm">
                         <thead className="bg-gray-50 text-gray-600">
                             <tr>
                                 <th className="p-3">Date</th>
                                 <th className="p-3">Items</th>
                                 <th className="p-3">Total</th>
                                 <th className="p-3">Status</th>
                             </tr>
                         </thead>
                         <tbody>
                             {patientInvoices.map(inv => (
                                 <tr key={inv.id} className="border-b border-gray-100">
                                     <td className="p-3">{inv.date}</td>
                                     <td className="p-3">{inv.items.length} items</td>
                                     <td className="p-3 font-bold">${inv.total.toFixed(2)}</td>
                                     <td className="p-3"><Badge type="success">{inv.status}</Badge></td>
                                 </tr>
                             ))}
                             {patientInvoices.length === 0 && <tr><td colSpan={4} className="p-4 text-center text-gray-500">No invoices found.</td></tr>}
                         </tbody>
                     </table>
                 )}
             </div>
        </div>
    );
};