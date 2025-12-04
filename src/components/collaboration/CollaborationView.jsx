import React, { useState } from 'react';
import { ConversationsList } from './ConversationsList';
import { ChatThread } from './ChatThread';
import { ContextPanel } from './ContextPanel';
import { CONVERSATIONS } from '../../lib/collaborationData';

export function CollaborationView({ onViewTwin }) {
    const [activeConversationId, setActiveConversationId] = useState(CONVERSATIONS[0]?.id);

    return (
        <div className="h-full flex bg-slate-100">
            {/* Left Column: Conversations List (20%) */}
            <div className="w-[20%] min-w-[280px] max-w-[350px] h-full">
                <ConversationsList
                    activeConversationId={activeConversationId}
                    onSelectConversation={setActiveConversationId}
                />
            </div>

            {/* Center Column: Chat Thread (50%) */}
            <div className="flex-1 h-full">
                <ChatThread
                    conversationId={activeConversationId}
                    onViewTwin={onViewTwin}
                />
            </div>

            {/* Right Column: Context & Permissions (30%) */}
            <div className="w-[30%] min-w-[320px] max-w-[400px] h-full">
                <ContextPanel conversationId={activeConversationId} />
            </div>
        </div>
    );
}
