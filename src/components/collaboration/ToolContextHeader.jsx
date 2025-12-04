import React from 'react';
import { ExternalLink, Activity } from 'lucide-react';
import { PRODUCTS } from '../../lib/data';

export function ToolContextHeader({ toolId, onViewTwin }) {
    // In a real app, this would fetch the tool data based on toolId
    // For now, we'll use the first product as a demo
    const tool = PRODUCTS[0];

    const getStatusColor = (status) => {
        const colors = {
            'Operational': 'bg-green-100 text-green-700 border-green-200',
            'Maintenance': 'bg-yellow-100 text-yellow-700 border-yellow-200',
            'Offline': 'bg-red-100 text-red-700 border-red-200'
        };
        return colors[status] || 'bg-slate-100 text-slate-700 border-slate-200';
    };

    return (
        <div className="bg-gradient-to-r from-slate-50 to-blue-50 border-b border-slate-200 p-4">
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-lg font-bold text-slate-900">{toolId}</h2>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(tool.status)}`}>
                            <Activity className="w-3 h-3 inline mr-1" />
                            {tool.status}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-200">
                            Phase: Production
                        </span>
                    </div>

                    <p className="text-sm text-slate-600 mb-2">
                        {tool.name} - High-precision industrial equipment for manufacturing operations
                    </p>

                    <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>Installed: {tool.installDate}</span>
                        <span>•</span>
                        <span>Location: {tool.location}</span>
                    </div>
                </div>

                <button
                    onClick={onViewTwin}
                    className="flex-shrink-0 px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all flex items-center gap-2"
                >
                    <ExternalLink className="w-4 h-4" />
                    View Twin
                </button>
            </div>
        </div>
    );
}
