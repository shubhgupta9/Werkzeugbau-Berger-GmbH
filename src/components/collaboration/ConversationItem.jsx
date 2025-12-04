import React from 'react';
import { User, Wrench, Building2, ShieldCheck, Scale } from 'lucide-react';
import { STAKEHOLDER_TYPES } from '../../lib/collaborationData';

const ROLE_ICONS = {
    [STAKEHOLDER_TYPES.CUSTOMER]: User,
    [STAKEHOLDER_TYPES.ENGINEER]: Wrench,
    [STAKEHOLDER_TYPES.MANUFACTURER]: Building2,
    [STAKEHOLDER_TYPES.AUDITOR]: ShieldCheck,
    [STAKEHOLDER_TYPES.REGULATOR]: Scale
};

export function ConversationItem({ conversation, isActive, onClick }) {
    const Icon = ROLE_ICONS[conversation.stakeholderType];

    const formatTime = (date) => {
        const now = new Date();
        const diff = now - date;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (minutes < 60) return `${minutes}m ago`;
        if (hours < 24) return `${hours}h ago`;
        return `${days}d ago`;
    };

    return (
        <button
            onClick={onClick}
            className={`w-full text-left px-3 py-3 rounded-lg transition-all ${isActive
                    ? 'bg-blue-50 border-l-4 border-blue-600 shadow-sm'
                    : 'hover:bg-slate-50 border-l-4 border-transparent'
                }`}
        >
            <div className="flex items-start gap-3">
                <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${isActive ? 'bg-blue-100' : 'bg-slate-100'
                    }`}>
                    <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-slate-600'}`} />
                </div>

                <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="text-sm font-semibold text-slate-900 truncate">
                            {conversation.toolId}
                        </h4>
                        {conversation.unreadCount > 0 && (
                            <span className="flex-shrink-0 w-5 h-5 bg-blue-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                {conversation.unreadCount}
                            </span>
                        )}
                    </div>

                    <p className="text-xs text-slate-600 mb-1.5 truncate">
                        {conversation.title}
                    </p>

                    <p className="text-xs text-slate-500 truncate mb-1">
                        {conversation.lastMessage}
                    </p>

                    <span className="text-xs text-slate-400">
                        {formatTime(conversation.lastMessageTime)}
                    </span>
                </div>
            </div>
        </button>
    );
}
