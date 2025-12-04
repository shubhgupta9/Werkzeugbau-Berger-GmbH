import React, { useState } from 'react';
import { Send, Paperclip, ChevronDown, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { AVAILABLE_ARTIFACTS } from '../../lib/collaborationData';

export function RichMessageComposer({ onSendMessage }) {
    const [message, setMessage] = useState('');
    const [showArtifactPicker, setShowArtifactPicker] = useState(false);
    const [selectedArtifacts, setSelectedArtifacts] = useState([]);

    const handleSend = () => {
        if (!message.trim() && selectedArtifacts.length === 0) return;

        onSendMessage({
            content: message,
            artifacts: selectedArtifacts
        });

        setMessage('');
        setSelectedArtifacts([]);
        setShowArtifactPicker(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const toggleArtifact = (artifact) => {
        setSelectedArtifacts(prev => {
            const exists = prev.find(a => a.id === artifact.id);
            if (exists) {
                return prev.filter(a => a.id !== artifact.id);
            } else {
                return [...prev, artifact];
            }
        });
    };

    const removeArtifact = (artifactId) => {
        setSelectedArtifacts(prev => prev.filter(a => a.id !== artifactId));
    };

    return (
        <div className="border-t border-slate-200 bg-white p-4">
            {/* Selected Artifacts */}
            {selectedArtifacts.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-2">
                    {selectedArtifacts.map(artifact => (
                        <div
                            key={artifact.id}
                            className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-lg text-sm"
                        >
                            <Paperclip className="w-3 h-3 text-blue-600" />
                            <span className="text-blue-900 font-medium">{artifact.name}</span>
                            <button
                                onClick={() => removeArtifact(artifact.id)}
                                className="ml-1 text-blue-600 hover:text-blue-800"
                            >
                                <X className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Input Area */}
            <div className="flex gap-2">
                <div className="flex-1 relative">
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type a message or link a portal artifact..."
                        rows={2}
                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    {/* Artifact Picker Button */}
                    <div className="relative">
                        <Button
                            onClick={() => setShowArtifactPicker(!showArtifactPicker)}
                            variant="outline"
                            className="px-3 py-2.5 h-auto"
                        >
                            <Paperclip className="w-4 h-4" />
                            <ChevronDown className="w-3 h-3 ml-1" />
                        </Button>

                        {/* Artifact Picker Dropdown */}
                        {showArtifactPicker && (
                            <div className="absolute bottom-full right-0 mb-2 w-72 bg-white border border-slate-200 rounded-lg shadow-lg z-10">
                                <div className="p-3 border-b border-slate-200">
                                    <h4 className="text-sm font-semibold text-slate-900">Link Portal Artifact</h4>
                                    <p className="text-xs text-slate-500 mt-1">Select artifacts to share in this conversation</p>
                                </div>
                                <div className="max-h-64 overflow-y-auto p-2">
                                    {AVAILABLE_ARTIFACTS.map(artifact => {
                                        const isSelected = selectedArtifacts.find(a => a.id === artifact.id);
                                        return (
                                            <button
                                                key={artifact.id}
                                                onClick={() => toggleArtifact(artifact)}
                                                className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${isSelected
                                                        ? 'bg-blue-50 border border-blue-200'
                                                        : 'hover:bg-slate-50'
                                                    }`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <Paperclip className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-slate-400'}`} />
                                                    <span className={isSelected ? 'text-blue-900 font-medium' : 'text-slate-700'}>
                                                        {artifact.name}
                                                    </span>
                                                </div>
                                                <span className="text-xs text-slate-500 ml-6">{artifact.type}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Send Button */}
                    <Button
                        onClick={handleSend}
                        disabled={!message.trim() && selectedArtifacts.length === 0}
                        className="px-3 py-2.5 h-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white disabled:opacity-50"
                    >
                        <Send className="w-4 h-4" />
                    </Button>
                </div>
            </div>

            <p className="text-xs text-slate-400 mt-2">
                Press Enter to send • Shift+Enter for new line • Only portal artifacts can be shared (no file uploads)
            </p>
        </div>
    );
}
