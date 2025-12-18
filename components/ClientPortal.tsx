import React, { useState, useEffect, useRef } from 'react';
import { Card, Button, Badge } from './ui';
import { Patient } from '../types';
import { MOCK_PATIENTS, MOCK_APPOINTMENTS } from '../constants';
import { MessageCircle, Calendar, FileText, Send } from 'lucide-react';
import { chatWithVetAI } from '../services/geminiService';

interface ClientPortalProps {
    userEmail: string; // Simulated
}

export const ClientPortal: React.FC<ClientPortalProps> = ({ userEmail }) => {
    // Simulate finding the owner's pet (hardcoded for demo)
    const myPets = MOCK_PATIENTS.slice(0, 1); 
    const myAppts = MOCK_APPOINTMENTS.filter(a => a.patientId === myPets[0].id);

    const [chatOpen, setChatOpen] = useState(false);
    const [messages, setMessages] = useState<{role: 'user' | 'model', text: string}[]>([
        { role: 'model', text: 'Hello! I am the PetCare AI Assistant. How can I help you today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = async () => {
        if (!input.trim()) return;
        const userMsg = input;
        setInput('');
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        
        setIsTyping(true);
        const response = await chatWithVetAI(userMsg, messages);
        setIsTyping(false);
        setMessages(prev => [...prev, { role: 'model', text: response }]);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in pb-20">
            <header className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">My Pet Portal</h1>
                    <p className="text-gray-500">Welcome back, {myPets[0].ownerName}</p>
                </div>
                <div className="flex items-center gap-4">
                    <img src="https://i.pravatar.cc/150?img=32" alt="Owner" className="w-10 h-10 rounded-full" />
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Pets List */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold text-gray-800">My Pets</h2>
                    {myPets.map(pet => (
                        <Card key={pet.id} className="overflow-hidden group hover:shadow-md transition-shadow">
                            <div className="h-32 bg-gray-200 overflow-hidden relative">
                                <img src={pet.photoUrl} alt={pet.name} className="w-full h-full object-cover" />
                                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/60 to-transparent p-4">
                                    <h3 className="text-white text-xl font-bold">{pet.name}</h3>
                                </div>
                            </div>
                            <div className="p-4 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Breed</span>
                                    <span className="font-medium text-gray-800">{pet.breed}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Age</span>
                                    <span className="font-medium text-gray-800">{pet.age} yrs</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-500">Weight</span>
                                    <span className="font-medium text-gray-800">{pet.weight} kg</span>
                                </div>
                                <div className="pt-4 flex gap-2">
                                    <Button variant="secondary" size="sm" className="w-full" icon={FileText}>Records</Button>
                                    <Button size="sm" className="w-full" icon={Calendar}>Book</Button>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Dashboard for Owner */}
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Upcoming Appointments">
                         {myAppts.length > 0 ? (
                            <div className="space-y-4">
                                {myAppts.map(appt => (
                                    <div key={appt.id} className="flex items-center p-4 border border-gray-100 rounded-xl bg-blue-50/50">
                                        <div className="p-3 bg-blue-100 rounded-lg text-blue-600 mr-4">
                                            <Calendar className="w-6 h-6" />
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-bold text-gray-900">{appt.type} with {appt.vetName}</p>
                                            <p className="text-sm text-gray-600">{appt.date} at {appt.time}</p>
                                        </div>
                                        <Badge type="info">{appt.status}</Badge>
                                    </div>
                                ))}
                            </div>
                         ) : (
                             <div className="text-center py-8 text-gray-500">No upcoming appointments.</div>
                         )}
                    </Card>

                    <Card title="Recent Activity">
                         <div className="space-y-4">
                             <div className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-0">
                                 <div className="w-2 h-2 mt-2 rounded-full bg-green-500 flex-shrink-0" />
                                 <div>
                                     <p className="text-sm font-medium text-gray-800">Vaccination Completed</p>
                                     <p className="text-xs text-gray-500">Rabies shot administered on Oct 15, 2023.</p>
                                 </div>
                             </div>
                             <div className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-0">
                                 <div className="w-2 h-2 mt-2 rounded-full bg-blue-500 flex-shrink-0" />
                                 <div>
                                     <p className="text-sm font-medium text-gray-800">Invoice Paid</p>
                                     <p className="text-xs text-gray-500">$120.00 for annual checkup.</p>
                                 </div>
                             </div>
                         </div>
                    </Card>
                </div>
            </div>

            {/* Chat Float */}
            <div className={`fixed bottom-6 right-6 w-96 bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden transition-all duration-300 z-50 ${chatOpen ? 'h-[500px]' : 'h-14'}`}>
                <div 
                    className="bg-vet-600 p-4 text-white flex justify-between items-center cursor-pointer hover:bg-vet-700 transition-colors"
                    onClick={() => setChatOpen(!chatOpen)}
                >
                    <div className="flex items-center gap-2">
                        <MessageCircle className="w-5 h-5" />
                        <span className="font-semibold">Ask Vet AI</span>
                    </div>
                    <span>{chatOpen ? '−' : '+'}</span>
                </div>
                
                {chatOpen && (
                    <div className="flex flex-col h-[calc(500px-56px)]">
                        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50">
                            {messages.map((m, i) => (
                                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[80%] rounded-xl px-4 py-2 text-sm ${
                                        m.role === 'user' 
                                            ? 'bg-vet-500 text-white rounded-br-none' 
                                            : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                                    }`}>
                                        {m.text}
                                    </div>
                                </div>
                            ))}
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-gray-200 rounded-full px-3 py-1 animate-pulse text-xs text-gray-500">Typing...</div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                        <div className="p-3 border-t border-gray-100 bg-white flex gap-2">
                            <input 
                                className="flex-1 px-3 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-vet-500"
                                placeholder="Type a message..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            />
                            <button onClick={handleSend} className="bg-vet-500 text-white p-2 rounded-full hover:bg-vet-600">
                                <Send className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};