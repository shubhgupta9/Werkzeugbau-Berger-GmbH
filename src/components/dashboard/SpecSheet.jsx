import React from 'react';
import { Download, Table as TableIcon, Filter } from 'lucide-react';
import { Button } from '../ui/Button';

export function SpecSheet({ data, productId }) {
    const handleDownload = () => {
        // Create CSV content from the data
        const headers = ['ID', 'Parameter', 'Value', 'Unit', 'Status'];
        const rows = data.map(row => [row.id, row.parameter, row.value, row.unit, row.status]);
        const csvContent = [headers, ...rows].map(row => row.join(',')).join('\n');

        // Create and trigger download
        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${productId}_Specifications.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    if (!data || data.length === 0) {
        return (
            <div className="flex items-center justify-center h-full text-slate-400">
                <p>No specifications available</p>
            </div>
        );
    }

    // Helper to categorize specs
    const getCategory = (id) => {
        if (id.startsWith('P-00')) return 'Mechanical';
        if (id.startsWith('P-01') && parseInt(id.split('-')[1]) <= 13) return 'Performance';
        if (id.startsWith('P-01')) return 'Operational';
        if (id.startsWith('P-02') && parseInt(id.split('-')[1]) <= 27) return 'Electrical & Env';
        if (id.startsWith('P-02') || id.startsWith('P-03')) return 'Dimensions';
        if (id.startsWith('L-')) return 'Lathe Specs';
        if (id.startsWith('R-')) return 'Robot Specs';
        return 'General';
    };

    // Group data
    const groupedData = data.reduce((acc, item) => {
        const category = getCategory(item.id);
        if (!acc[category]) acc[category] = [];
        acc[category].push(item);
        return acc;
    }, {});

    return (
        <div className="flex flex-col h-full bg-white overflow-hidden">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-2">
                    <TableIcon className="w-4 h-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-700">Technical Specifications</span>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="h-8 gap-2 text-slate-500">
                        <Filter className="w-3 h-3" />
                        Filter
                    </Button>
                    <div className="w-px h-4 bg-slate-200" />
                    <Button size="sm" variant="industrial" className="h-8 gap-2" onClick={handleDownload}>
                        <Download className="w-3 h-3" />
                        Download CSV
                    </Button>
                </div>
            </div>

            {/* Data Grid */}
            <div className="flex-1 overflow-auto p-4 bg-slate-50/50">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Object.entries(groupedData).map(([category, items]) => (
                        <div key={category} className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                            <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 font-semibold text-xs text-slate-700 uppercase tracking-wider">
                                {category}
                            </div>
                            <div className="divide-y divide-slate-50">
                                {items.map((row) => (
                                    <div key={row.id} className="px-3 py-2 flex items-center justify-between hover:bg-slate-50 transition-colors">
                                        <div className="flex flex-col min-w-0">
                                            <span className="text-xs font-medium text-slate-600 truncate" title={row.parameter}>{row.parameter}</span>
                                            <span className="text-[10px] text-slate-400 font-mono">{row.id}</span>
                                        </div>
                                        <div className="flex items-center gap-2 ml-2">
                                            <span className="text-xs font-bold text-slate-800">{row.value} <span className="text-slate-400 font-normal">{row.unit}</span></span>
                                            {row.status !== 'Normal' && (
                                                <div className={`w-1.5 h-1.5 rounded-full ${row.status === 'Warning' ? 'bg-amber-500' : 'bg-red-500'
                                                    }`} title={row.status} />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="border-t border-slate-200 bg-white px-4 py-2 text-xs text-slate-500 flex justify-between">
                <span className="font-medium">Showing {data.length} parameters in {Object.keys(groupedData).length} categories</span>
                <span className="font-mono">Live Data • Updated 2 min ago</span>
            </div>
        </div>
    );
}
