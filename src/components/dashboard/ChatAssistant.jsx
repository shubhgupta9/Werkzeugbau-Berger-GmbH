import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';

export function ChatAssistant({ product }) {
    const [messages, setMessages] = useState([
        {
            id: 1,
            type: 'assistant',
            content: `Hello! I'm your AI assistant for ${product.name}. I can help you with technical specifications, maintenance procedures, and troubleshooting.`,
            timestamp: new Date(Date.now() - 120000)
        },
        {
            id: 2,
            type: 'user',
            content: 'What are the key specifications for this equipment?',
            timestamp: new Date(Date.now() - 60000)
        },
        {
            id: 3,
            type: 'assistant',
            content: `Based on the technical documentation, here are the key specs:\n• Dimensions: 480mm x 300mm\n• Material: Industrial grade steel\n• Installation Date: ${product.installDate}\n• Current Status: ${product.status}\n\nWould you like more detailed information about any specific aspect?`,
            timestamp: new Date(Date.now() - 30000)
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const newUserMessage = {
            id: messages.length + 1,
            type: 'user',
            content: inputValue,
            timestamp: new Date()
        };

        setMessages([...messages, newUserMessage]);
        setInputValue('');

        // Simulate AI response
        setTimeout(() => {
            const aiResponse = {
                id: messages.length + 2,
                type: 'assistant',
                content: 'I understand your question. In a production environment, this would connect to an AI service to provide intelligent responses about the equipment, maintenance schedules, and technical documentation.',
                timestamp: new Date()
            };
            setMessages(prev => [...prev, aiResponse]);
        }, 1000);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="flex flex-col h-full bg-gradient-to-br from-slate-50 to-blue-50/30 border-t border-slate-200">
            {/* Header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white border-b border-slate-200">
                <div className="relative">
                    <Bot className="w-5 h-5 text-blue-600" />
                    <Sparkles className="w-3 h-3 text-amber-500 absolute -top-1 -right-1" />
                </div>
                <div className="flex-1">
                    <h3 className="text-sm font-semibold text-slate-900">AI Technical Assistant</h3>
                    <p className="text-xs text-slate-500">Ask me anything about this equipment</p>
                </div>
                <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-slate-600">Online</span>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex gap-3 ${message.type === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                        {/* Avatar */}
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                            message.type === 'assistant' 
                                ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white' 
                                : 'bg-gradient-to-br from-slate-600 to-slate-700 text-white'
                        }`}>
                            {message.type === 'assistant' ? (
                                <Bot className="w-4 h-4" />
                            ) : (
                                <User className="w-4 h-4" />
                            )}
                        </div>

                        {/* Message Content */}
                        <div className={`flex flex-col max-w-[75%] ${message.type === 'user' ? 'items-end' : 'items-start'}`}>
                            <div className={`rounded-2xl px-4 py-2.5 ${
                                message.type === 'assistant'
                                    ? 'bg-white border border-slate-200 shadow-sm'
                                    : 'bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md'
                            }`}>
                                <p className={`text-sm whitespace-pre-line ${
                                    message.type === 'assistant' ? 'text-slate-700' : 'text-white'
                                }`}>
                                    {message.content}
                                </p>
                            </div>
                            <span className="text-xs text-slate-400 mt-1 px-2">
                                {formatTime(message.timestamp)}
                            </span>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-slate-200">
                <div className="flex gap-2">
                    <div className="flex-1 relative">
                        <input
                            ref={inputRef}
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Ask about specifications, maintenance, or troubleshooting..."
                            className="w-full px-4 py-2.5 pr-12 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm placeholder:text-slate-400 transition-all"
                        />
                    </div>
                    <Button
                        onClick={handleSend}
                        disabled={!inputValue.trim()}
                        className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
                    >
                        <Send className="w-4 h-4" />
                    </Button>
                </div>
                <p className="text-xs text-slate-400 mt-2 text-center">
                    AI responses are simulated. Press Enter to send.
                </p>
            </div>
        </div>
    );
}
