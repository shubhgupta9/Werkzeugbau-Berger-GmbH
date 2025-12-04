import React from 'react';
import { ModelViewer } from './ModelViewer';
import { Activity, Thermometer, Zap, Clock, Info, Calendar, MapPin, Tag } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

export function StatusPanel({ product }) {
    const getStatusColor = (color) => {
        switch (color) {
            case 'emerald': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
            case 'amber': return 'text-amber-600 bg-amber-50 border-amber-200';
            case 'red': return 'text-red-600 bg-red-50 border-red-200';
            default: return 'text-slate-600 bg-slate-50 border-slate-200';
        }
    };

    return (
        <div className="h-full flex flex-col gap-6">
            {/* 3D Viewer Card */}
            <Card className="flex-1 min-h-[400px] overflow-hidden flex flex-col">
                <CardHeader className="py-3 px-4 border-b border-slate-100 bg-slate-50/50 flex flex-row items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        <CardTitle className="text-sm font-medium text-slate-700">Live Digital Twin</CardTitle>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStatusColor(product.statusColor)}`}>
                        {product.status}
                    </span>
                </CardHeader>
                <div className="flex-1 relative bg-slate-100">
                    <ModelViewer product={product} />
                </div>
            </Card>

            {/* Product Details Card */}
            <Card>
                <CardHeader className="py-3 px-4 border-b border-slate-100 bg-slate-50/50">
                    <CardTitle className="text-sm font-medium text-slate-700">Asset Details</CardTitle>
                </CardHeader>
                <CardContent className="p-4 space-y-4">
                    <div>
                        <h3 className="text-lg font-bold text-slate-900">{product.name}</h3>
                        <p className="text-sm text-slate-500 mt-1 leading-relaxed">{product.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Tag className="w-4 h-4 text-slate-400" />
                            <span>{product.category}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                            <MapPin className="w-4 h-4 text-slate-400" />
                            <span>{product.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-600">
                            <Calendar className="w-4 h-4 text-slate-400" />
                            <span>Installed: {product.installDate}</span>
                        </div>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-100">
                        <div className="text-center p-2 rounded bg-slate-50">
                            <p className="text-[10px] text-slate-500 uppercase font-bold">Efficiency</p>
                            <p className="text-sm font-bold text-slate-900">94%</p>
                        </div>
                        <div className="text-center p-2 rounded bg-slate-50">
                            <p className="text-[10px] text-slate-500 uppercase font-bold">Temp</p>
                            <p className="text-sm font-bold text-slate-900">62°C</p>
                        </div>
                        <div className="text-center p-2 rounded bg-slate-50">
                            <p className="text-[10px] text-slate-500 uppercase font-bold">Power</p>
                            <p className="text-sm font-bold text-slate-900">450kW</p>
                        </div>
                        <div className="text-center p-2 rounded bg-slate-50">
                            <p className="text-[10px] text-slate-500 uppercase font-bold">Uptime</p>
                            <p className="text-sm font-bold text-slate-900">12d</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
