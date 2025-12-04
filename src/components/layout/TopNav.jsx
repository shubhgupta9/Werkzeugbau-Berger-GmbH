import React, { useState } from 'react';
import { Hexagon, Bell, Settings, User, Download, ChevronDown, LogOut, Box, MessageSquare } from 'lucide-react';
import { Button } from '../ui/Button';
import { PRODUCTS } from '../../lib/data';

export function TopNav({ currentProduct, onProductChange, onLogout, currentView, onViewChange }) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur shadow-sm">
            <div className="flex h-16 items-center px-6">
                {/* Branding */}
                <div className="flex items-center gap-2 mr-8">
                    <div className="flex items-center justify-center w-8 h-8 rounded bg-industrial-primary text-white shadow-sm">
                        <Hexagon className="w-5 h-5" />
                    </div>
                    <span className="text-lg font-bold tracking-tight text-slate-900">Twin Portal</span>
                </div>

                {/* Context Selector */}
                <div className="relative flex items-center gap-3 border-l border-slate-200 pl-6">
                    <div className="flex items-center gap-2 text-slate-500">
                        <Box className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">Select Asset</span>
                    </div>

                    <div className="relative">
                        <Button
                            variant="outline"
                            className="gap-2 font-mono text-sm font-medium min-w-[200px] justify-between bg-slate-50 border-slate-200 hover:bg-white hover:border-industrial-primary transition-all"
                            onClick={() => setIsOpen(!isOpen)}
                        >
                            {currentProduct.id}
                            <ChevronDown className="w-4 h-4 text-slate-400" />
                        </Button>

                        {isOpen && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                                <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                                    <div className="px-3 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Available Assets</div>
                                    {PRODUCTS.map((product) => (
                                        <button
                                            key={product.id}
                                            className="w-full text-left px-4 py-3 text-sm hover:bg-slate-50 flex flex-col gap-1 border-l-2 border-transparent hover:border-industrial-primary transition-colors"
                                            onClick={() => {
                                                onProductChange(product);
                                                setIsOpen(false);
                                            }}
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="font-bold text-slate-900">{product.id}</span>
                                                <span className={`w-2 h-2 rounded-full ${product.statusColor === 'emerald' ? 'bg-emerald-500' :
                                                    product.statusColor === 'amber' ? 'bg-amber-500' : 'bg-red-500'
                                                    }`} />
                                            </div>
                                            <span className="text-xs text-slate-500 truncate">{product.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Primary Navigation */}
                <div className="flex items-center gap-2 ml-6 border-l border-slate-200 pl-6">
                    <Button
                        variant={currentView === 'dashboard' ? 'default' : 'ghost'}
                        size="sm"
                        className="gap-2"
                        onClick={() => onViewChange('dashboard')}
                    >
                        <Box className="w-4 h-4" />
                        Dashboard
                    </Button>
                    <Button
                        variant={currentView === 'collaboration' ? 'default' : 'ghost'}
                        size="sm"
                        className="gap-2"
                        onClick={() => onViewChange('collaboration')}
                    >
                        <MessageSquare className="w-4 h-4" />
                        Collaboration
                    </Button>
                </div>

                <div className="flex-1" />

                {/* User Tools */}
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="text-slate-500 hover:text-slate-900">
                        <Bell className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-slate-500 hover:text-slate-900">
                        <Settings className="w-5 h-5" />
                    </Button>
                    <div className="w-px h-6 bg-slate-200 mx-2" />
                    <Button variant="outline" size="sm" className="gap-2 hidden sm:flex">
                        <Download className="w-4 h-4" />
                        Source
                    </Button>
                    <div className="flex items-center gap-2 ml-2 pl-2 border-l border-slate-200">
                        <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center">
                            <User className="w-4 h-4 text-slate-600" />
                        </div>
                        <div className="hidden md:block text-xs text-right mr-2">
                            <p className="font-medium text-slate-900">Admin User</p>
                            <p className="text-slate-500">Engineering</p>
                        </div>
                        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-red-600" onClick={onLogout}>
                            <LogOut className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
