import React from 'react';
import { Search } from 'lucide-react';
import { ConversationItem } from './ConversationItem';
import { CONVERSATIONS, CONVERSATION_GROUPS } from '../../lib/collaborationData';

export function ConversationsList({ activeConversationId, onSelectConversation }) {
    const groupedConversations = {
        [CONVERSATION_GROUPS.MY_TOOLS]: CONVERSATIONS.filter(c => c.group === CONVERSATION_GROUPS.MY_TOOLS),
        [CONVERSATION_GROUPS.AUDITS]: CONVERSATIONS.filter(c => c.group === CONVERSATION_GROUPS.AUDITS),
        [CONVERSATION_GROUPS.SUPPLIERS]: CONVERSATIONS.filter(c => c.group === CONVERSATION_GROUPS.SUPPLIERS)
    };

    const groupTitles = {
        [CONVERSATION_GROUPS.MY_TOOLS]: 'My Tools',
        [CONVERSATION_GROUPS.AUDITS]: 'Audits & Compliance',
        [CONVERSATION_GROUPS.SUPPLIERS]: 'Suppliers'
    };

    return (
        <div className="h-full flex flex-col bg-white border-r border-slate-200">
            {/* Header */}
            <div className="p-4 border-b border-slate-200">
                <h2 className="text-lg font-bold text-slate-900 mb-3">Conversations</h2>

                {/* Search */}
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search conversations..."
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
            </div>

            {/* Conversation Groups */}
            <div className="flex-1 overflow-y-auto">
                {Object.entries(groupedConversations).map(([groupKey, conversations]) => (
                    <div key={groupKey} className="mb-4">
                        <h3 className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider bg-slate-50">
                            {groupTitles[groupKey]}
                        </h3>
                        <div className="px-2 py-1 space-y-1">
                            {conversations.map(conversation => (
                                <ConversationItem
                                    key={conversation.id}
                                    conversation={conversation}
                                    isActive={conversation.id === activeConversationId}
                                    onClick={() => onSelectConversation(conversation.id)}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
