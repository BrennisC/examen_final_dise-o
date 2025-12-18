import React, { useState } from 'react';
import { Card, Button, Badge, Input } from './ui';
import { useApp } from '../context/AppContext';
import { Search, Filter, AlertTriangle, Plus, Minus, Package } from 'lucide-react';
import { Product } from '../types';

export const Inventory: React.FC = () => {
    const { inventory, updateStock } = useApp();
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState<'ALL' | 'LOW'>('ALL');

    const filteredInventory = inventory.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === 'ALL' || (filter === 'LOW' && (item.status === 'LOW' || item.stock === 0));
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Inventory Management</h1>
                    <p className="text-gray-500">Track medicine, food, and supplies.</p>
                </div>
                <div className="flex gap-2">
                    <Button variant={filter === 'ALL' ? 'primary' : 'secondary'} onClick={() => setFilter('ALL')}>All Items</Button>
                    <Button variant={filter === 'LOW' ? 'danger' : 'secondary'} onClick={() => setFilter('LOW')} icon={AlertTriangle}>Low Stock</Button>
                </div>
            </div>

            <Card className="p-0">
                <div className="p-4 border-b border-gray-100 bg-gray-50">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                        <input 
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-vet-500"
                            placeholder="Search by product name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-700 font-medium">
                            <tr>
                                <th className="px-6 py-4">Product Name</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Price</th>
                                <th className="px-6 py-4">Expiry</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Stock Level</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredInventory.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 font-medium text-gray-900 flex items-center gap-2">
                                        <div className="p-2 bg-gray-100 rounded-lg text-gray-500">
                                            <Package className="w-4 h-4" />
                                        </div>
                                        {item.name}
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 rounded bg-gray-100 text-xs">{item.category}</span>
                                    </td>
                                    <td className="px-6 py-4">${item.price.toFixed(2)}</td>
                                    <td className="px-6 py-4">{item.expiryDate || 'N/A'}</td>
                                    <td className="px-6 py-4">
                                        <Badge type={item.status === 'OK' ? 'success' : 'error'}>
                                            {item.status}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className={`font-bold ${item.stock < 10 ? 'text-red-600' : 'text-gray-900'}`}>{item.stock}</span>
                                            <div className="w-20 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                                <div 
                                                    className={`h-full rounded-full ${item.stock < 10 ? 'bg-red-500' : 'bg-vet-500'}`} 
                                                    style={{ width: `${Math.min((item.stock / 100) * 100, 100)}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-1">
                                            <button 
                                                className="p-1 hover:bg-gray-200 rounded text-gray-600"
                                                onClick={() => updateStock(item.id, -1)}
                                                disabled={item.stock <= 0}
                                            >
                                                <Minus className="w-4 h-4" />
                                            </button>
                                            <button 
                                                className="p-1 hover:bg-gray-200 rounded text-gray-600"
                                                onClick={() => updateStock(item.id, 1)}
                                            >
                                                <Plus className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    );
};