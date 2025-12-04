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
            <div className="flex-1 overflow-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-50 sticky top-0 z-10 border-b-2 border-slate-200">
                        <tr>
                            <th className="px-6 py-3 font-semibold border-r border-slate-200">ID</th>
                            <th className="px-6 py-3 font-semibold border-r border-slate-200">Parameter</th>
                            <th className="px-6 py-3 font-semibold border-r border-slate-200">Value</th>
                            <th className="px-6 py-3 font-semibold border-r border-slate-200">Unit</th>
                            <th className="px-6 py-3 font-semibold">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {data.map((row) => (
                            <tr key={row.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-3 font-mono text-slate-500 border-r border-slate-100">{row.id}</td>
                                <td className="px-6 py-3 font-medium text-slate-900 border-r border-slate-100">{row.parameter}</td>
                                <td className="px-6 py-3 font-mono text-slate-700 font-semibold border-r border-slate-100">{row.value}</td>
                                <td className="px-6 py-3 text-slate-500 border-r border-slate-100">{row.unit}</td>
                                <td className="px-6 py-3">
                                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${row.status === 'Normal'
                                            ? 'bg-emerald-50 text-emerald-700 ring-emerald-600/20'
                                            : row.status === 'Warning'
                                                ? 'bg-amber-50 text-amber-700 ring-amber-600/20'
                                                : 'bg-red-50 text-red-700 ring-red-600/20'
                                        }`}>
                                        {row.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-4 py-2 text-xs text-slate-500 flex justify-between">
                <span className="font-medium">Showing {data.length} parameters</span>
                <span className="font-mono">Live Data • Updated 2 min ago</span>
            </div>
        </div>
    );
}
