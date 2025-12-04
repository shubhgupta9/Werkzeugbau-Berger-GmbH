import React, { useState } from 'react';
import { FileText, FileSpreadsheet, Presentation, File, Download, Eye, X } from 'lucide-react';
import { Button } from '../ui/Button';

// Sample data for Excel/CSV preview
const SAMPLE_EXCEL_DATA = [
    ['Timestamp', 'Sensor ID', 'Temperature (°C)', 'Pressure (bar)', 'Status'],
    ['2023-10-28 08:00', 'TEMP-01', '62.5', '12.3', 'Normal'],
    ['2023-10-28 08:15', 'TEMP-01', '63.2', '12.5', 'Normal'],
    ['2023-10-28 08:30', 'TEMP-01', '64.1', '12.4', 'Normal'],
    ['2023-10-28 08:45', 'TEMP-01', '65.8', '12.6', 'Warning'],
    ['2023-10-28 09:00', 'TEMP-01', '67.2', '12.8', 'Warning'],
    ['2023-10-28 09:15', 'TEMP-02', '58.3', '11.9', 'Normal'],
    ['2023-10-28 09:30', 'TEMP-02', '59.1', '12.0', 'Normal'],
    ['2023-10-28 09:45', 'TEMP-02', '60.5', '12.2', 'Normal'],
];

export function FileViewer({ files }) {
    const [selectedFile, setSelectedFile] = useState(files[0] || null);

    const getIcon = (type) => {
        switch (type) {
            case 'excel': return <FileSpreadsheet className="w-5 h-5 text-emerald-600" />;
            case 'csv': return <FileSpreadsheet className="w-5 h-5 text-blue-600" />;
            case 'pdf': return <FileText className="w-5 h-5 text-red-600" />;
            case 'ppt': return <Presentation className="w-5 h-5 text-orange-600" />;
            default: return <File className="w-5 h-5 text-slate-500" />;
        }
    };

    const getFileExtension = (type) => {
        switch (type) {
            case 'excel': return '.xlsx';
            case 'csv': return '.csv';
            case 'pdf': return '.pdf';
            case 'ppt': return '.pptx';
            default: return '';
        }
    };

    const handleDownload = (file) => {
        // Create dummy file content based on type
        let content = '';
        let mimeType = 'text/plain';

        if (file.type === 'csv' || file.type === 'excel') {
            content = SAMPLE_EXCEL_DATA.map(row => row.join(',')).join('\n');
            mimeType = 'text/csv';
        } else if (file.type === 'pdf') {
            content = 'PDF Document Content - ' + file.name;
            mimeType = 'application/pdf';
        } else if (file.type === 'ppt') {
            content = 'PowerPoint Presentation - ' + file.name;
            mimeType = 'application/vnd.ms-powerpoint';
        }

        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = file.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const renderPreview = () => {
        if (!selectedFile) {
            return (
                <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-50">
                    <File className="w-16 h-16 mb-3 opacity-20" />
                    <p className="text-sm font-medium">Select a file to preview</p>
                    <p className="text-xs text-slate-400 mt-1">Click on any file from the list</p>
                </div>
            );
        }

        if (selectedFile.type === 'excel' || selectedFile.type === 'csv') {
            return (
                <div className="w-full h-full overflow-auto bg-white p-4">
                    <div className="mb-3 flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-slate-700">Data Preview</h3>
                        <span className="text-xs text-slate-500">{SAMPLE_EXCEL_DATA.length - 1} rows × {SAMPLE_EXCEL_DATA[0].length} columns</span>
                    </div>
                    <div className="border border-slate-200 rounded-lg overflow-hidden shadow-sm">
                        <table className="w-full text-xs">
                            <thead className="bg-slate-50 border-b-2 border-slate-200">
                                <tr>
                                    {SAMPLE_EXCEL_DATA[0].map((header, i) => (
                                        <th key={i} className="px-3 py-2 text-left font-bold text-slate-700 border-r border-slate-200 last:border-r-0">
                                            {header}
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {SAMPLE_EXCEL_DATA.slice(1).map((row, rowIdx) => (
                                    <tr key={rowIdx} className="border-b border-slate-100 hover:bg-blue-50/30 transition-colors">
                                        {row.map((cell, cellIdx) => (
                                            <td key={cellIdx} className="px-3 py-2 font-mono text-slate-600 border-r border-slate-100 last:border-r-0">
                                                {cellIdx === 4 ? (
                                                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${cell === 'Normal' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                                                        }`}>
                                                        {cell}
                                                    </span>
                                                ) : cell}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <div className="mt-3 text-xs text-slate-500">
                        <span className="font-medium">Last updated:</span> {selectedFile.date}
                    </div>
                </div>
            );
        }

        if (selectedFile.type === 'ppt') {
            return (
                <div className="w-full h-full flex items-center justify-center bg-slate-100 p-8">
                    <div className="aspect-video w-full max-w-2xl bg-white shadow-xl border-2 border-slate-200 rounded-lg overflow-hidden">
                        <div className="h-12 bg-gradient-to-r from-orange-600 to-orange-500 flex items-center px-6">
                            <Presentation className="w-5 h-5 text-white mr-2" />
                            <h2 className="text-white font-bold text-lg">Safety Protocol Training</h2>
                        </div>
                        <div className="p-8 flex flex-col items-center justify-center h-[calc(100%-3rem)]">
                            <h1 className="text-3xl font-bold text-slate-900 mb-6">Machine Safety Guidelines</h1>
                            <div className="space-y-3 w-full max-w-md">
                                <div className="flex items-center gap-3 text-slate-700">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">1</div>
                                    <span>Emergency Stop Procedures</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-700">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">2</div>
                                    <span>Personal Protective Equipment</span>
                                </div>
                                <div className="flex items-center gap-3 text-slate-700">
                                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold">3</div>
                                    <span>Maintenance Protocols</span>
                                </div>
                            </div>
                            <div className="mt-8 text-xs text-slate-400 font-mono">SLIDE 1 / 12</div>
                        </div>
                    </div>
                </div>
            );
        }

        // PDF Preview
        return (
            <div className="w-full h-full flex items-center justify-center bg-slate-100 p-6">
                <div className="bg-white shadow-xl border-2 border-slate-200 w-full max-w-2xl aspect-[1/1.4] p-8 flex flex-col rounded-lg">
                    <div className="border-b-2 border-slate-900 pb-3 mb-4 flex items-center gap-2">
                        <FileText className="w-6 h-6 text-red-600" />
                        <div>
                            <h1 className="text-xl font-bold text-slate-900">OPERATOR MANUAL</h1>
                            <p className="text-sm text-slate-600 mt-1">Version 2.0 • {selectedFile.date}</p>
                        </div>
                    </div>

                    <div className="space-y-3 flex-1">
                        <div>
                            <h2 className="text-lg font-bold text-slate-800 mb-2">1. Introduction</h2>
                            <div className="space-y-1">
                                <div className="w-full h-2 bg-slate-200 rounded" />
                                <div className="w-11/12 h-2 bg-slate-200 rounded" />
                                <div className="w-10/12 h-2 bg-slate-200 rounded" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-slate-800 mb-2">2. Specifications</h2>
                            <div className="space-y-1">
                                <div className="w-full h-2 bg-slate-200 rounded" />
                                <div className="w-9/12 h-2 bg-slate-200 rounded" />
                            </div>
                        </div>

                        <div>
                            <h2 className="text-lg font-bold text-slate-800 mb-2">3. Operation</h2>
                            <div className="space-y-1">
                                <div className="w-full h-2 bg-slate-200 rounded" />
                                <div className="w-10/12 h-2 bg-slate-200 rounded" />
                                <div className="w-11/12 h-2 bg-slate-200 rounded" />
                            </div>
                        </div>
                    </div>

                    <div className="mt-auto pt-4 border-t border-slate-200 text-center text-xs text-slate-400 font-mono">
                        Page 1 of 24 • {selectedFile.name}
                    </div>
                </div>
            </div>
        );
    };

    if (!files || files.length === 0) {
        return (
            <div className="flex items-center justify-center h-full text-slate-400">
                <p>No files available</p>
            </div>
        );
    }

    return (
        <div className="flex h-full bg-white overflow-hidden">
            {/* File List */}
            <div className="w-72 border-r border-slate-200 bg-slate-50 flex flex-col">
                <div className="p-3 border-b border-slate-200 font-semibold text-sm text-slate-700 bg-white flex items-center justify-between">
                    <span>Documents ({files.length})</span>
                </div>
                <div className="flex-1 overflow-auto">
                    {files.map((file, idx) => (
                        <div
                            key={idx}
                            className={`p-3 border-b border-slate-100 transition-all ${selectedFile === file ? 'bg-white border-l-4 border-l-blue-600 shadow-sm' : 'border-l-4 border-l-transparent hover:bg-white hover:border-l-slate-300'
                                }`}
                        >
                            <button
                                onClick={() => setSelectedFile(file)}
                                className="w-full text-left flex items-start gap-3"
                            >
                                <div className="mt-0.5">{getIcon(file.type)}</div>
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-slate-900 truncate">{file.name}</p>
                                    <p className="text-xs text-slate-500 mt-0.5">{file.size} • {file.date}</p>
                                    <span className="inline-block mt-1 px-2 py-0.5 bg-slate-100 text-slate-600 text-[10px] font-mono rounded">
                                        {file.type.toUpperCase()}
                                    </span>
                                </div>
                            </button>
                            <Button
                                size="sm"
                                variant="outline"
                                className="w-full mt-2 h-7 gap-2 text-xs"
                                onClick={() => handleDownload(file)}
                            >
                                <Download className="w-3 h-3" /> Download {getFileExtension(file.type)}
                            </Button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Preview Area */}
            <div className="flex-1 flex flex-col min-w-0">
                <div className="h-12 border-b border-slate-200 flex items-center justify-between px-4 bg-white">
                    <div className="flex items-center gap-2 min-w-0">
                        {selectedFile && getIcon(selectedFile.type)}
                        <span className="text-sm font-medium text-slate-700 truncate">
                            {selectedFile ? selectedFile.name : 'Preview'}
                        </span>
                    </div>
                    {selectedFile && (
                        <Button size="sm" variant="industrial" className="h-8 gap-2" onClick={() => handleDownload(selectedFile)}>
                            <Download className="w-3 h-3" /> Download
                        </Button>
                    )}
                </div>
                <div className="flex-1 overflow-auto">
                    {renderPreview()}
                </div>
            </div>
        </div>
    );
}
