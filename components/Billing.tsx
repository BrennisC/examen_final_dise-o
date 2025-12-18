import React, { useState } from 'react';
import { Card, Button, Input, Select, Badge } from './ui';
import { useApp } from '../context/AppContext';
import { ShoppingCart, Trash2, Printer, Mail, CheckCircle } from 'lucide-react';
import { Product, InvoiceItem } from '../types';

export const Billing: React.FC = () => {
    const { patients, inventory, addInvoice } = useApp();
    const [selectedPatientId, setSelectedPatientId] = useState('');
    const [cart, setCart] = useState<InvoiceItem[]>([]);
    const [checkoutComplete, setCheckoutComplete] = useState(false);

    const handleAddItem = (productId: string) => {
        const product = inventory.find(p => p.id === productId);
        if (!product) return;

        const existing = cart.find(i => i.productId === productId);
        if (existing) {
            setCart(cart.map(i => i.productId === productId ? { ...i, quantity: i.quantity + 1, total: (i.quantity + 1) * i.price } : i));
        } else {
            setCart([...cart, {
                id: Math.random().toString(),
                productId: product.id,
                description: product.name,
                quantity: 1,
                price: product.price,
                total: product.price
            }]);
        }
    };

    const removeItem = (id: string) => {
        setCart(cart.filter(i => i.id !== id));
    };

    const subtotal = cart.reduce((acc, item) => acc + item.total, 0);
    const tax = subtotal * 0.10; // 10% tax mock
    const total = subtotal + tax;

    const handleCheckout = () => {
        if (!selectedPatientId || cart.length === 0) return;
        const patient = patients.find(p => p.id === selectedPatientId);
        
        addInvoice({
            id: `INV-${Date.now()}`,
            patientId: selectedPatientId,
            patientName: patient?.name || 'Unknown',
            date: new Date().toISOString().split('T')[0],
            items: cart,
            subtotal,
            tax,
            total,
            status: 'Paid'
        });
        setCheckoutComplete(true);
    };

    const reset = () => {
        setCart([]);
        setSelectedPatientId('');
        setCheckoutComplete(false);
    };

    if (checkoutComplete) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-12 bg-white rounded-xl shadow-sm text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                    <CheckCircle className="w-10 h-10" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Payment Successful</h2>
                <p className="text-gray-500 mb-8">Invoice #INV-{Date.now()} has been generated and sent to the owner.</p>
                <div className="flex gap-4">
                    <Button variant="secondary" icon={Printer}>Print Invoice</Button>
                    <Button variant="secondary" icon={Mail}>Email Invoice</Button>
                    <Button onClick={reset}>New Transaction</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
            {/* Left: Product Selection */}
            <div className="lg:col-span-2 space-y-6 flex flex-col h-full">
                <Card className="flex-none">
                    <Select label="Select Patient for Billing" value={selectedPatientId} onChange={e => setSelectedPatientId(e.target.value)}>
                        <option value="">-- Choose Patient --</option>
                        {patients.map(p => (
                            <option key={p.id} value={p.id}>{p.name} - {p.ownerName}</option>
                        ))}
                    </Select>
                </Card>

                <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-6 overflow-y-auto">
                     <h3 className="font-bold text-gray-800 mb-4">Services & Inventory</h3>
                     <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                         {inventory.map(item => (
                             <button 
                                key={item.id}
                                disabled={item.stock === 0}
                                onClick={() => handleAddItem(item.id)}
                                className="flex flex-col items-start p-4 border border-gray-200 rounded-lg hover:border-vet-500 hover:bg-vet-50 transition-all text-left disabled:opacity-50"
                             >
                                 <span className="font-semibold text-gray-900">{item.name}</span>
                                 <span className="text-xs text-gray-500 mb-2">{item.category}</span>
                                 <div className="mt-auto flex justify-between w-full items-center">
                                     <span className="font-bold text-vet-700">${item.price}</span>
                                     {item.stock < 10 && item.category !== 'Service' && <span className="text-xs text-red-500">{item.stock} left</span>}
                                 </div>
                             </button>
                         ))}
                     </div>
                </div>
            </div>

            {/* Right: Cart Summary */}
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 flex flex-col h-full">
                <div className="p-6 border-b border-gray-100 bg-gray-50 rounded-t-xl">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <ShoppingCart className="w-5 h-5 text-vet-600" /> Current Order
                    </h2>
                </div>
                
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {cart.length === 0 ? (
                        <div className="text-center text-gray-400 py-12">Cart is empty</div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                                <div>
                                    <p className="font-medium text-sm text-gray-900">{item.description}</p>
                                    <p className="text-xs text-gray-500">${item.price} x {item.quantity}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="font-bold text-gray-800">${item.total.toFixed(2)}</span>
                                    <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-xl space-y-4">
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                            <span>Tax (10%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-xl font-bold text-gray-900 pt-2 border-t border-gray-200">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>
                    <Button 
                        className="w-full py-4 text-lg" 
                        disabled={cart.length === 0 || !selectedPatientId}
                        onClick={handleCheckout}
                    >
                        Checkout & Pay
                    </Button>
                </div>
            </div>
        </div>
    );
};