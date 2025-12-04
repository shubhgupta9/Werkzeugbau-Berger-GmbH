import React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/Tabs';
import { TechnicalDrawing } from './TechnicalDrawing';
import { SpecSheet } from './SpecSheet';
import { FileViewer } from './FileViewer';
import { FileText, Table, FolderOpen } from 'lucide-react';

export function DocumentPanel({ product }) {
    return (
        <div className="h-full flex flex-col bg-white border border-slate-200 rounded-lg overflow-hidden">
            <Tabs defaultValue="drawing" className="h-full flex flex-col">
                <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
                    <TabsList className="w-full grid grid-cols-3">
                        <TabsTrigger value="drawing" className="gap-2">
                            <FileText className="w-4 h-4" /> 2D Drawing
                        </TabsTrigger>
                        <TabsTrigger value="specs" className="gap-2">
                            <Table className="w-4 h-4" /> Specifications
                        </TabsTrigger>
                        <TabsTrigger value="files" className="gap-2">
                            <FolderOpen className="w-4 h-4" /> Files
                        </TabsTrigger>
                    </TabsList>
                </div>

                <TabsContent value="drawing" className="flex-1 min-h-0 overflow-hidden">
                    <TechnicalDrawing product={product} />
                </TabsContent>
                <TabsContent value="specs" className="flex-1 min-h-0 overflow-hidden">
                    <SpecSheet data={product.specs} productId={product.id} />
                </TabsContent>
                <TabsContent value="files" className="flex-1 min-h-0 overflow-hidden">
                    <FileViewer files={product.files || []} />
                </TabsContent>
            </Tabs>
        </div>
    );
}
