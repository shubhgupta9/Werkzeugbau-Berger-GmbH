import React, { useState } from 'react';
import { FileText, Box, Settings, Table, Filter, ExternalLink, ChevronRight } from 'lucide-react';
import { ComplianceBanner } from './ComplianceBanner';
import { CURRENT_USER, ROLE_PERMISSIONS, STAKEHOLDER_TYPES } from '../../lib/collaborationData';

const ROLE_ARTIFACTS = {
    [STAKEHOLDER_TYPES.CUSTOMER]: [
        { id: 'doc-1', name: 'User Manual v2.3', type: 'Documentation', icon: FileText },
        { id: 'doc-2', name: 'Maintenance Schedule Q4', type: 'Documentation', icon: FileText },
        { id: '3d-1', name: 'CNC-MILL-04 3D Model', type: '3D View', icon: Box },
        { id: 'spec-1', name: 'Technical Specifications', type: 'Specifications', icon: Table },
        { id: 'base-1', name: 'Baseline Configuration v1.0', type: 'Baseline', icon: Settings }
    ],
    [STAKEHOLDER_TYPES.ENGINEER]: [
        { id: 'all-1', name: 'All Documentation', type: 'Full Access', icon: FileText },
        { id: 'all-2', name: 'All 3D Models & Drawings', type: 'Full Access', icon: Box },
        { id: 'all-3', name: 'All Parameters & Configs', type: 'Full Access', icon: Settings },
        { id: 'all-4', name: 'All Specifications', type: 'Full Access', icon: Table }
    ],
    [STAKEHOLDER_TYPES.MANUFACTURER]: [
        { id: 'proc-1', name: 'Manufacturing Process Guide', type: 'Process Info', icon: FileText },
        { id: 'change-1', name: 'Change Request CR-2024-045', type: 'Change Request', icon: FileText },
        { id: 'spec-2', name: 'Technical Specifications', type: 'Technical Specs', icon: Table },
        { id: 'draw-1', name: 'Component CAD Drawings', type: 'Drawings', icon: Box }
    ],
    [STAKEHOLDER_TYPES.AUDITOR]: [
        { id: 'comp-1', name: 'ISO 9001 Certificate', type: 'Compliance', icon: FileText },
        { id: 'comp-2', name: 'Safety Compliance Report', type: 'Compliance', icon: FileText },
        { id: 'audit-1', name: 'Audit Trail 2024', type: 'Audit Trail', icon: Table },
        { id: 'cert-1', name: 'CE Certification', type: 'Certification', icon: FileText }
    ],
    [STAKEHOLDER_TYPES.REGULATOR]: [
        { id: 'comp-3', name: 'Regulatory Compliance Report', type: 'Compliance', icon: FileText },
        { id: 'safe-1', name: 'Safety Assessment Report', type: 'Safety Report', icon: FileText },
        { id: 'cert-2', name: 'All Certifications', type: 'Certifications', icon: FileText },
        { id: 'inc-1', name: 'Incident Reports Log', type: 'Incident Reports', icon: FileText }
    ]
};

export function ContextPanel({ conversationId }) {
    const [filter, setFilter] = useState('all'); // 'all' or 'shared'
    const userRole = CURRENT_USER.role;
    const artifacts = ROLE_ARTIFACTS[userRole] || [];

    const handleJumpToAAS = (artifactId) => {
        console.log('Jump to AAS submodel:', artifactId);
        // In a real app, this would navigate to the specific AAS view
    };

    return (
        <div className="h-full flex flex-col bg-white border-l border-slate-200">
            {/* Header */}
            <div className="p-4 border-b border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-1">Context & Permissions</h2>
                <p className="text-xs text-slate-500">
                    Role: <span className="font-medium text-slate-700">{CURRENT_USER.role === STAKEHOLDER_TYPES.ENGINEER ? 'Berger Engineer' : CURRENT_USER.role}</span>
                </p>
            </div>

            {/* Compliance Banner */}
            <div className="px-4 pt-4">
                <ComplianceBanner />
            </div>

            {/* Filters */}
            <div className="px-4 pb-3">
                <div className="flex items-center gap-2">
                    <Filter className="w-4 h-4 text-slate-500" />
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="flex-1 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="all">All available artifacts</option>
                        <option value="shared">Shared in this chat</option>
                    </select>
                </div>
            </div>

            {/* Artifacts List */}
            <div className="flex-1 overflow-y-auto px-4 pb-4">
                <div className="space-y-1">
                    {artifacts.map(artifact => {
                        const Icon = artifact.icon;
                        return (
                            <div
                                key={artifact.id}
                                className="group p-3 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-lg transition-all cursor-pointer"
                            >
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-8 h-8 bg-white group-hover:bg-blue-100 border border-slate-200 group-hover:border-blue-300 rounded-lg flex items-center justify-center transition-colors">
                                        <Icon className="w-4 h-4 text-slate-600 group-hover:text-blue-600" />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-sm font-medium text-slate-900 truncate">
                                            {artifact.name}
                                        </h4>
                                        <p className="text-xs text-slate-500 mt-0.5">
                                            {artifact.type}
                                        </p>

                                        <button
                                            onClick={() => handleJumpToAAS(artifact.id)}
                                            className="mt-2 text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <ExternalLink className="w-3 h-3" />
                                            Jump to AAS submodel
                                        </button>
                                    </div>

                                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 flex-shrink-0 transition-colors" />
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Permissions Info */}
                <div className="mt-6 p-3 bg-slate-50 border border-slate-200 rounded-lg">
                    <h4 className="text-xs font-semibold text-slate-700 mb-2">Your Permissions</h4>
                    <div className="space-y-1 text-xs text-slate-600">
                        <p>• View: {ROLE_PERMISSIONS[userRole]?.canView.join(', ')}</p>
                        {ROLE_PERMISSIONS[userRole]?.canEdit.length > 0 && (
                            <p>• Edit: {ROLE_PERMISSIONS[userRole]?.canEdit.join(', ')}</p>
                        )}
                        <p>• Share: {ROLE_PERMISSIONS[userRole]?.canShare.join(', ')}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
