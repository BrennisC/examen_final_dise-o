import React, { useState } from 'react';
import { Card, Button, Badge, Modal, Input, Select } from './ui';
import { useApp } from '../context/AppContext';
import { ChevronLeft, ChevronRight, Plus, Clock, User, Calendar as CalIcon } from 'lucide-react';
import { Appointment } from '../types';

export const Agenda: React.FC = () => {
    const { appointments, addAppointment, updateAppointmentStatus, patients } = useApp();
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // New Appointment Form State
    const [newAppt, setNewAppt] = useState<Partial<Appointment>>({
        time: '09:00',
        type: 'Checkup',
        vetName: 'Dr. House'
    });

    const timeSlots = Array.from({ length: 18 }, (_, i) => {
        const hour = Math.floor(i / 2) + 8;
        const minute = i % 2 === 0 ? '00' : '30';
        return `${hour.toString().padStart(2, '0')}:${minute}`;
    });

    const handleDateChange = (days: number) => {
        const date = new Date(selectedDate);
        date.setDate(date.getDate() + days);
        setSelectedDate(date.toISOString().split('T')[0]);
    };

    const getAppointmentsForSlot = (time: string) => {
        return appointments.filter(a => a.date === selectedDate && a.time === time);
    };

    const handleSubmit = () => {
        if (!newAppt.patientId || !newAppt.date || !newAppt.time) return;
        
        const patient = patients.find(p => p.id === newAppt.patientId);
        
        addAppointment({
            id: Math.random().toString(36).substr(2, 9),
            patientId: newAppt.patientId,
            patientName: patient?.name || 'Unknown',
            type: newAppt.type as any,
            date: newAppt.date,
            time: newAppt.time,
            status: 'Scheduled',
            vetName: newAppt.vetName || 'Dr. House'
        });
        setIsModalOpen(false);
        setNewAppt({ time: '09:00', type: 'Checkup', vetName: 'Dr. House' });
    };

    return (
        <div className="space-y-6 h-full flex flex-col">
            <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-4">
                    <button onClick={() => handleDateChange(-1)} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronLeft /></button>
                    <div className="flex items-center gap-2">
                        <CalIcon className="w-5 h-5 text-vet-600" />
                        <span className="text-xl font-bold text-gray-800">
                            {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                        </span>
                    </div>
                    <button onClick={() => handleDateChange(1)} className="p-2 hover:bg-gray-100 rounded-lg"><ChevronRight /></button>
                </div>
                <Button icon={Plus} onClick={() => {
                    setNewAppt({ ...newAppt, date: selectedDate });
                    setIsModalOpen(true);
                }}>New Appointment</Button>
            </div>

            <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                <div className="flex-1 overflow-y-auto">
                    {timeSlots.map(time => {
                        const slotAppts = getAppointmentsForSlot(time);
                        return (
                            <div key={time} className="flex border-b border-gray-100 min-h-[80px] group hover:bg-gray-50">
                                <div className="w-24 border-r border-gray-100 p-4 text-gray-500 font-medium text-sm text-center">
                                    {time}
                                </div>
                                <div className="flex-1 p-2 flex gap-4 relative">
                                    {/* Slot click area to create appt could go here */}
                                    {slotAppts.map(appt => (
                                        <div 
                                            key={appt.id} 
                                            className={`
                                                flex-1 p-3 rounded-lg border-l-4 shadow-sm text-sm cursor-pointer transition-transform hover:-translate-y-1
                                                ${appt.type === 'Surgery' ? 'bg-red-50 border-red-500 text-red-900' : 
                                                  appt.type === 'Vaccine' ? 'bg-blue-50 border-blue-500 text-blue-900' :
                                                  'bg-green-50 border-green-500 text-green-900'}
                                            `}
                                            onClick={() => {
                                                if (appt.status === 'Scheduled') updateAppointmentStatus(appt.id, 'In Progress');
                                                else if (appt.status === 'In Progress') updateAppointmentStatus(appt.id, 'Completed');
                                            }}
                                        >
                                            <div className="flex justify-between items-start">
                                                <span className="font-bold">{appt.patientName}</span>
                                                <Badge type="neutral">{appt.status}</Badge>
                                            </div>
                                            <div className="mt-1 flex gap-2 text-xs opacity-80">
                                                <span>{appt.type}</span>
                                                <span>•</span>
                                                <span>{appt.vetName}</span>
                                            </div>
                                        </div>
                                    ))}
                                    {slotAppts.length === 0 && (
                                        <div className="w-full h-full opacity-0 group-hover:opacity-100 flex items-center pl-4 text-gray-400 text-xs">
                                            <span 
                                                className="cursor-pointer hover:text-vet-600 hover:underline"
                                                onClick={() => {
                                                    setNewAppt({ ...newAppt, date: selectedDate, time });
                                                    setIsModalOpen(true);
                                                }}
                                            >
                                                + Click to book
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Appointment">
                <div className="space-y-4">
                    <Select 
                        label="Patient" 
                        value={newAppt.patientId || ''} 
                        onChange={e => setNewAppt({...newAppt, patientId: e.target.value})}
                    >
                        <option value="">Select a patient...</option>
                        {patients.map(p => (
                            <option key={p.id} value={p.id}>{p.name} ({p.ownerName})</option>
                        ))}
                    </Select>
                    
                    <div className="grid grid-cols-2 gap-4">
                        <Input type="date" label="Date" value={newAppt.date || ''} onChange={e => setNewAppt({...newAppt, date: e.target.value})} />
                        <Input type="time" label="Time" value={newAppt.time || ''} onChange={e => setNewAppt({...newAppt, time: e.target.value})} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Select label="Type" value={newAppt.type} onChange={e => setNewAppt({...newAppt, type: e.target.value as any})}>
                            <option value="Checkup">Checkup</option>
                            <option value="Vaccine">Vaccine</option>
                            <option value="Surgery">Surgery</option>
                            <option value="Emergency">Emergency</option>
                        </Select>
                         <Select label="Veterinarian" value={newAppt.vetName} onChange={e => setNewAppt({...newAppt, vetName: e.target.value})}>
                            <option value="Dr. House">Dr. House</option>
                            <option value="Dr. Wilson">Dr. Wilson</option>
                            <option value="Dr. Cuddy">Dr. Cuddy</option>
                        </Select>
                    </div>
                    
                    <div className="pt-4 flex justify-end gap-2">
                        <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleSubmit}>Schedule Appointment</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};