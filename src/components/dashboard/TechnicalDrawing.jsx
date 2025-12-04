import React from 'react';
import { ZoomIn, ZoomOut, Download, FileText, Ruler } from 'lucide-react';
import { Button } from '../ui/Button';
import { ChatAssistant } from './ChatAssistant';

export function TechnicalDrawing({ product }) {
    const color = product.modelConfig.color;

    return (
        <div className="flex flex-col h-full bg-white overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-2">
                    <Ruler className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">CAD/PDF Drawing - {product.id}</span>
                </div>
                <div className="flex items-center gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ZoomOut className="w-4 h-4" />
                    </Button>
                    <span className="text-xs font-mono text-slate-500 px-2">1:50</span>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                        <ZoomIn className="w-4 h-4" />
                    </Button>
                    <div className="w-px h-4 bg-slate-200 mx-2" />
                    <Button size="sm" variant="outline" className="h-8 gap-2">
                        <Download className="w-3 h-3" />
                        Download
                    </Button>
                </div>
            </div>

            {/* Drawing Area - 60% height */}
            <div className="h-[60%] bg-white p-6 overflow-auto flex items-center justify-center border-b border-slate-200">
                <div className="w-full max-w-4xl">
                    {/* Technical Drawing SVG */}
                    <svg viewBox="0 0 600 400" className="w-full h-full border border-slate-300">
                        <defs>
                            <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#f1f5f9" strokeWidth="0.5" />
                            </pattern>
                            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                                <polygon points="0 0, 10 3.5, 0 7" fill="#64748b" />
                            </marker>
                        </defs>

                        {/* Background Grid */}
                        <rect width="100%" height="100%" fill="url(#grid)" />

                        {/* Main Assembly - Front View */}
                        <g transform="translate(150, 80)">
                            {/* Base Plate */}
                            <rect x="0" y="120" width="300" height="20" fill="none" stroke="#1e293b" strokeWidth="2" />
                            <line x1="0" y1="140" x2="20" y2="160" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
                            <line x1="280" y1="140" x2="300" y2="160" stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />

                            {/* Main Body */}
                            <rect x="50" y="40" width="200" height="80" fill="none" stroke={color || "#475569"} strokeWidth="2.5" />

                            {/* Internal Details - Dashed Rectangles */}
                            <rect x="70" y="55" width="60" height="50" fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,2" />
                            <rect x="170" y="55" width="60" height="50" fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4,2" />

                            {/* Mounting Holes with Crosshairs */}
                            <circle cx="80" cy="80" r="8" fill="none" stroke="#334155" strokeWidth="2" />
                            <circle cx="220" cy="80" r="8" fill="none" stroke="#334155" strokeWidth="2" />

                            {/* Crosshairs Left */}
                            <line x1="72" y1="72" x2="88" y2="88" stroke="#334155" strokeWidth="1" />
                            <line x1="88" y1="72" x2="72" y2="88" stroke="#334155" strokeWidth="1" />

                            {/* Crosshairs Right */}
                            <line x1="212" y1="72" x2="228" y2="88" stroke="#334155" strokeWidth="1" />
                            <line x1="228" y1="72" x2="212" y2="88" stroke="#334155" strokeWidth="1" />

                            {/* Dimension Lines */}
                            {/* Width dimension (480) */}
                            <line x1="40" y1="150" x2="260" y2="150" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrowhead)" markerStart="url(#arrowhead)" />
                            <line x1="0" y1="140" x2="0" y2="155" stroke="#64748b" strokeWidth="1" />
                            <line x1="300" y1="140" x2="300" y2="155" stroke="#64748b" strokeWidth="1" />
                            <text x="150" y="165" textAnchor="middle" className="text-sm font-sans fill-slate-600 font-medium">480</text>

                            {/* Height dimension (300) */}
                            <line x1="270" y1="40" x2="270" y2="120" stroke="#64748b" strokeWidth="1.5" markerEnd="url(#arrowhead)" markerStart="url(#arrowhead)" />
                            <line x1="250" y1="40" x2="275" y2="40" stroke="#64748b" strokeWidth="1" />
                            <line x1="250" y1="120" x2="275" y2="120" stroke="#64748b" strokeWidth="1" />
                            <text x="285" y="85" textAnchor="start" className="text-sm font-sans fill-slate-600 font-medium">300</text>

                            {/* Detail callout - Red dashed circle and box */}
                            <circle cx="80" cy="80" r="25" fill="none" stroke="#ef4444" strokeWidth="1.5" strokeDasharray="3,3" />
                            <line x1="100" y1="65" x2="130" y2="35" stroke="#ef4444" strokeWidth="1.5" />

                            {/* Detail Label Box */}
                            <rect x="130" y="15" width="80" height="25" fill="white" stroke="#1e293b" strokeWidth="1.5" />
                            <text x="170" y="32" textAnchor="middle" className="text-xs font-bold fill-red-600">DETAIL A</text>
                        </g>

                        {/* Title Block - Bottom Right */}
                        <g transform="translate(380, 310)">
                            <rect x="0" y="0" width="200" height="70" fill="white" stroke="#1e293b" strokeWidth="2" />
                            <line x1="0" y1="18" x2="200" y2="18" stroke="#1e293b" strokeWidth="1" />
                            <line x1="0" y1="40" x2="200" y2="40" stroke="#1e293b" strokeWidth="1" />
                            <line x1="100" y1="40" x2="100" y2="70" stroke="#1e293b" strokeWidth="1" />

                            <text x="5" y="13" className="text-[11px] font-bold fill-slate-900">High-Precision CNC Milling Center</text>
                            <text x="5" y="32" className="text-[10px] fill-slate-700">PART NO: {product.id}</text>

                            <text x="5" y="55" className="text-[9px] fill-slate-500">SCALE: 1:50</text>
                            <text x="5" y="66" className="text-[9px] fill-slate-500">DATE: 2022-05-15</text>

                            <text x="105" y="55" className="text-[9px] fill-slate-500">MATERIAL: STEEL</text>
                            <text x="105" y="66" className="text-[9px] fill-slate-500">REV: A</text>
                        </g>
                    </svg>
                </div>
            </div>

            {/* AI Chat Assistant - 40% height */}
            <div className="h-[40%] min-h-0">
                <ChatAssistant product={product} />
            </div>
        </div>
    );
}
