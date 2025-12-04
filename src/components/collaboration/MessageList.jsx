import React, { useRef, useEffect } from 'react';
import { User, Wrench, Building2, ShieldCheck, Scale, Box, FileText, Settings, Table, Paperclip } from 'lucide-react';
import { STAKEHOLDER_TYPES, STAKEHOLDER_CONFIG } from '../../lib/collaborationData';

const ROLE_ICONS = {
    [STAKEHOLDER_TYPES.CUSTOMER]: User,
    [STAKEHOLDER_TYPES.ENGINEER]: Wrench,
    [STAKEHOLDER_TYPES.MANUFACTURER]: Building2,
    [STAKEHOLDER_TYPES.AUDITOR]: ShieldCheck,
    [STAKEHOLDER_TYPES.REGULATOR]: Scale
};

const ARTIFACT_ICONS = {
    '3d-view': Box,
    'drawing': FileText,
    'document': FileText,
    'parameters': Settings,
    'specifications': Table,
    'audit-trail': ShieldCheck
};

export function MessageList({ messages }) {
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((message) => {
                const RoleIcon = ROLE_ICONS[message.senderRole];
                const config = STAKEHOLDER_CONFIG[message.senderRole];

                return (
                    <div key={message.id} className="flex gap-3">
                        {/* Avatar */}
                        <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${config.bgClass} border-2 ${config.borderClass}`}>
                            <RoleIcon className={`w-5 h-5 ${config.textClass}`} />
                        </div>

                        {/* Message Content */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-baseline gap-2 mb-1">
                                <span className="text-sm font-semibold text-slate-900">
                                    {message.senderName}
                                </span>
                                <span className={`text-xs px-2 py-0.5 rounded-full ${config.badgeClass}`}>
                                    {config.label}
                                </span>
                                <span className="text-xs text-slate-400">
                                    {formatTime(message.timestamp)}
                                </span>
                            </div>

                            <div className={`bg-white border ${config.borderClass} rounded-lg p-3 shadow-sm`}>
                                <p className="text-sm text-slate-700 whitespace-pre-line">
                                    {message.content}
                                </p>

                                {/* Artifacts */}
                                {message.artifacts && message.artifacts.length > 0 && (
                                    <div className="mt-3 space-y-2">
                                        {message.artifacts.map((artifact, idx) => {
                                            const ArtifactIcon = ARTIFACT_ICONS[artifact.type] || Paperclip;
                                            return (
                                                <div
                                                    key={idx}
                                                    className="flex items-center gap-2 p-2 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 transition-colors cursor-pointer"
                                                >
                                                    <ArtifactIcon className="w-4 h-4 text-blue-600 flex-shrink-0" />
                                                    <span className="text-xs font-medium text-blue-900 truncate">
                                                        {artifact.name}
                                                    </span>
                                                    <span className="text-xs text-blue-600 ml-auto flex-shrink-0">
                                                        View →
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
            <div ref={messagesEndRef} />
        </div>
    );
}
