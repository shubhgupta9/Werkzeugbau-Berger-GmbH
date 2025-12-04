import React from 'react';
import { ToolContextHeader } from './ToolContextHeader';
import { MessageList } from './MessageList';
import { RichMessageComposer } from './RichMessageComposer';
import { MESSAGES, CONVERSATIONS, CURRENT_USER, STAKEHOLDER_CONFIG } from '../../lib/collaborationData';

export function ChatThread({ conversationId, onViewTwin }) {
    const conversation = CONVERSATIONS.find(c => c.id === conversationId);
    const messages = MESSAGES[conversationId] || [];

    const handleSendMessage = (messageData) => {
        // In a real app, this would send the message to the backend
        console.log('Sending message:', messageData);

        // For demo purposes, we could add the message to the local state
        // This would require lifting state up or using a state management solution
    };

    if (!conversation) {
        return (
            <div className="h-full flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <p className="text-slate-500 text-sm">Select a conversation to start chatting</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col bg-white">
            <ToolContextHeader
                toolId={conversation.toolId}
                onViewTwin={onViewTwin}
            />
            <MessageList messages={messages} />
            <RichMessageComposer onSendMessage={handleSendMessage} />
        </div>
    );
}
