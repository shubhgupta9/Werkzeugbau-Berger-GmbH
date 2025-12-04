import React from 'react';
import { Maximize2, RotateCcw, Layers, ZoomIn, ZoomOut } from 'lucide-react';
import { Button } from '../ui/Button';

export function ModelViewer({ product }) {
    return (
        <div className="relative w-full h-full min-h-[400px] bg-white rounded-lg border border-slate-200 overflow-hidden flex items-center justify-center">
            <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md border border-slate-200 rounded-md px-3 py-1.5 shadow-sm">
                <span className="text-xs font-mono font-medium text-slate-600">WERKZEUGBEGLEITBUCH | {product.id}</span>
            </div>

            <div className="absolute bottom-4 right-4 z-10 flex gap-2">
                <Button variant="secondary" size="icon" className="bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm hover:bg-white">
                    <ZoomOut className="w-4 h-4 text-slate-600" />
                </Button>
                <Button variant="secondary" size="icon" className="bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm hover:bg-white">
                    <ZoomIn className="w-4 h-4 text-slate-600" />
                </Button>
                <Button variant="secondary" size="icon" className="bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm hover:bg-white">
                    <RotateCcw className="w-4 h-4 text-slate-600" />
                </Button>
                <Button variant="secondary" size="icon" className="bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm hover:bg-white">
                    <Maximize2 className="w-4 h-4 text-slate-600" />
                </Button>
            </div>

            {/* Image Display */}
            <div className="w-full h-full p-6 overflow-auto">
                <img
                    src="/werkzeugbegleitbuch.png"
                    alt="Werkzeugbegleitbuch - Tool Documentation"
                    className="w-full h-full object-contain"
                />
            </div>
        </div>
    );
}
