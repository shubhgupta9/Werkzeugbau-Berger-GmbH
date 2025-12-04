import React from 'react';
import { Shield, Lock } from 'lucide-react';

export function ComplianceBanner() {
    return (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-3 mb-4">
            <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Shield className="w-4 h-4 text-blue-600" />
                    </div>
                </div>
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <Lock className="w-3 h-3 text-blue-600" />
                        <h4 className="text-xs font-semibold text-blue-900">Data Protection & Compliance</h4>
                    </div>
                    <p className="text-xs text-blue-700 leading-relaxed">
                        All communication and shared artifacts follow <span className="font-medium">EU Data Act</span> & <span className="font-medium">IDSA data-usage policies</span>.
                        Access is strictly role-based and AAS-controlled.
                    </p>
                    <button className="text-xs text-blue-600 hover:text-blue-800 font-medium mt-1 hover:underline">
                        View policy details →
                    </button>
                </div>
            </div>
        </div>
    );
}
