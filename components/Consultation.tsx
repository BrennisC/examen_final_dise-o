import React, { useState } from 'react';
import { Card, Button, Input, Badge } from './ui';
import { Patient } from '../types';
import { Stethoscope, FileText, Pill, Save, Sparkles, AlertCircle } from 'lucide-react';
import { generateDiagnosisSuggestion } from '../services/geminiService';

interface ConsultationProps {
    patient: Patient;
    onClose: () => void;
}

export const Consultation: React.FC<ConsultationProps> = ({ patient, onClose }) => {
    const [symptoms, setSymptoms] = useState('');
    const [diagnosis, setDiagnosis] = useState('');
    const [treatment, setTreatment] = useState('');
    const [aiLoading, setAiLoading] = useState(false);
    const [notes, setNotes] = useState('');

    const handleAiSuggest = async () => {
        if (!symptoms) return;
        setAiLoading(true);
        const suggestion = await generateDiagnosisSuggestion(symptoms, patient.species, patient.breed, patient.age);
        setDiagnosis(suggestion.diagnosis);
        setTreatment(suggestion.treatment);
        setAiLoading(false);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4">
                    <img src={patient.photoUrl} alt={patient.name} className="w-16 h-16 rounded-full object-cover border-2 border-vet-500" />
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Consultation: {patient.name}</h2>
                        <p className="text-gray-500 text-sm">{patient.breed} • {patient.age} years • {patient.weight}kg</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="secondary" onClick={onClose}>Cancel</Button>
                    <Button icon={Save}>Finalize Consultation</Button>
                </div>
            </div>

            {patient.allergies.length > 0 && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
                    <AlertCircle className="text-red-600 w-5 h-5" />
                    <div>
                        <span className="font-bold text-red-800">Critical Alert:</span>
                        <span className="text-red-700 ml-2">Patient is allergic to: {patient.allergies.join(', ')}</span>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card title="Clinical Evaluation" className="border-t-4 border-t-vet-500">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Symptoms / Reason for Visit</label>
                                <textarea 
                                    className="w-full p-3 border border-gray-300 rounded-lg h-32 focus:ring-2 focus:ring-vet-500 focus:outline-none"
                                    placeholder="Describe current symptoms..."
                                    value={symptoms}
                                    onChange={(e) => setSymptoms(e.target.value)}
                                ></textarea>
                                <div className="mt-2 flex justify-end">
                                    <Button 
                                        size="sm" 
                                        variant="secondary" 
                                        icon={Sparkles} 
                                        onClick={handleAiSuggest}
                                        isLoading={aiLoading}
                                        disabled={!symptoms}
                                        className="text-trust-600 border-trust-200 bg-trust-50 hover:bg-trust-100"
                                    >
                                        AI Suggest Diagnosis
                                    </Button>
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Diagnosis</label>
                                <Input 
                                    value={diagnosis} 
                                    onChange={(e) => setDiagnosis(e.target.value)} 
                                    placeholder="Medical diagnosis..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Treatment Plan</label>
                                <textarea 
                                    className="w-full p-3 border border-gray-300 rounded-lg h-24 focus:ring-2 focus:ring-vet-500 focus:outline-none"
                                    value={treatment}
                                    onChange={(e) => setTreatment(e.target.value)}
                                    placeholder="Medication, rest, diet..."
                                ></textarea>
                            </div>
                        </div>
                    </Card>

                     <Card title="Prescription & Services">
                        <div className="p-4 bg-gray-50 rounded-lg border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-500 min-h-[100px] cursor-pointer hover:bg-gray-100 transition-colors">
                            <Pill className="w-8 h-8 mb-2 opacity-50" />
                            <p>Click to add medication or services from Inventory</p>
                        </div>
                     </Card>
                </div>

                <div className="space-y-6">
                    <Card title="Vitals History">
                         <div className="space-y-3">
                             <div className="flex justify-between items-center text-sm">
                                 <span className="text-gray-500">Last Weight</span>
                                 <span className="font-medium">32.0 kg</span>
                             </div>
                             <div className="flex justify-between items-center text-sm">
                                 <span className="text-gray-500">Temp</span>
                                 <span className="font-medium">38.5 °C</span>
                             </div>
                             <div className="flex justify-between items-center text-sm">
                                 <span className="text-gray-500">Heart Rate</span>
                                 <span className="font-medium">80 bpm</span>
                             </div>
                         </div>
                         <Button variant="ghost" size="sm" className="w-full mt-4 text-trust-600">Update Vitals</Button>
                    </Card>

                    <Card title="Quick Templates">
                        <div className="flex flex-wrap gap-2">
                            {['Routine Checkup', 'Vaccination', 'Deworming', 'Ear Infection'].map(t => (
                                <button key={t} className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-xs text-gray-700 transition-colors">
                                    {t}
                                </button>
                            ))}
                        </div>
                    </Card>
                    
                    <div className="bg-white p-4 rounded-xl border border-gray-200 text-center">
                        <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Signed by</p>
                        <div className="font-handwriting text-xl text-gray-800 mb-1 font-bold italic">Dr. Gregory House</div>
                        <p className="text-xs text-gray-500">License: #VET-9921</p>
                    </div>
                </div>
            </div>
        </div>
    );
};