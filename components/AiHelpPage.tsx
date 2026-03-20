import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../hooks/useChat';
import Icon from './Icon';
import { ChatMessage } from '../types';
import ConfirmationModal from './ConfirmationModal';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import OfflineNotification from './OfflineNotification';

// Add type declarations for the Web Speech API
declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

const formatMarkdown = (text: string) => {
    // Bolding with **text**
    let formattedText = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // Split into paragraphs by double newline, or just single newlines if no double ones exist.
    const paragraphs = formattedText.includes('\n\n') ? formattedText.split('\n\n') : [formattedText];

    const htmlParagraphs = paragraphs.map(p => {
        // Handle lists within a paragraph block
        if (p.match(/^\s*[\*-]/)) {
            const listItems = p.split('\n').map(item => {
                const content = item.replace(/^\s*[\*-]\s*/, '');
                return `<li>${content}</li>`;
            }).join('');
            return `<ul class="list-disc list-inside my-2 space-y-1">${listItems}</ul>`;
        }
        // Regular paragraph, replace single newlines with <br>
        return `<p>${p.replace(/\n/g, '<br>')}</p>`;
    });

    return { __html: htmlParagraphs.join('') };
};

const Message: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const [copied, setCopied] = useState(false);
    const isUser = message.isUser;

    const handleCopy = () => {
        if (copied) return;
        navigator.clipboard.writeText(message.text)
            .then(() => {
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
            })
            .catch(err => {
                console.error('Failed to copy message:', err);
            });
    };

    return (
        <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
            {!isUser && (
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
                    <Icon name="bot" className="w-5 h-5 text-white" />
                </div>
            )}
            <div
                className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl shadow-sm ${
                    isUser
                        ? 'bg-green-600 text-white rounded-br-none'
                        : 'bg-white text-slate-700 rounded-bl-none border border-slate-200'
                }`}
            >
                {isUser ? (
                    <p>{message.text}</p>
                ) : (
                    <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={formatMarkdown(message.text)} />
                )}
                <div className={`text-xs mt-1.5 ${isUser ? 'text-green-200' : 'text-slate-400'} text-right`}>
                    {message.timestamp}
                </div>
            </div>
            {/* Conditionally render the copy button for AI messages, excluding the initial greeting */}
            {!isUser && message.id !== 'init' && (
                <button 
                    onClick={handleCopy} 
                    title={copied ? "Copied!" : "Copy response"}
                    className={`p-1.5 rounded-full transition-all duration-200 ease-in-out ${
                        copied 
                        ? 'bg-green-100 text-green-600' 
                        : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
                    }`}
                >
                    <Icon name={copied ? 'check' : 'copy'} className="w-4 h-4" />
                </button>
            )}
        </div>
    );
};

const AiHelpPage: React.FC = () => {
    const { messages, isLoading, error, sendMessage, clearChat } = useChat();
    const isOnline = useOnlineStatus();
    const [inputValue, setInputValue] = useState('');
    const [isClearModalOpen, setIsClearModalOpen] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const textareaRef = useRef<HTMLTextAreaElement | null>(null);
    const [isListening, setIsListening] = useState(false);
    const recognitionRef = useRef<any | null>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);
    
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            const scrollHeight = textareaRef.current.scrollHeight;
            textareaRef.current.style.height = `${scrollHeight}px`;
        }
    }, [inputValue]);
    
    // Setup Speech Recognition
    useEffect(() => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.lang = 'en-US';
            recognition.interimResults = false;

            recognition.onstart = () => setIsListening(true);
            recognition.onend = () => setIsListening(false);
            recognition.onresult = (event: any) => {
                const transcript = event.results[0][0].transcript;
                setInputValue(prev => prev ? `${prev} ${transcript}` : transcript);
            };
            recognition.onerror = (event: any) => {
                console.error('Speech recognition error', event.error);
                setIsListening(false);
            };
            
            recognitionRef.current = recognition;
        }
    }, []);

    const handleSendMessage = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (inputValue.trim() && !isLoading) {
            sendMessage(inputValue);
            setInputValue('');
        }
    };
    
    const handleVoiceInput = () => {
        if (!recognitionRef.current) return;

        if (isListening) {
            recognitionRef.current.stop();
        } else {
            recognitionRef.current.start();
        }
    };


    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };
    
    if (!isOnline) {
        return <OfflineNotification message="The AI Assistant requires an internet connection to help you." />;
    }

    return (
        <div className="flex flex-col h-full bg-slate-50">
            <div className="flex-shrink-0 flex items-center justify-between p-4 border-b border-slate-200 bg-white">
                 <h3 className="text-lg font-semibold text-slate-800">AI Assistant</h3>
                 <button 
                     onClick={() => setIsClearModalOpen(true)}
                     className="text-slate-500 hover:text-red-600 transition-colors p-1 rounded-full"
                     title="Clear Chat History"
                     disabled={messages.length <= 1}
                 >
                     <Icon name="trash-2" className="w-5 h-5" />
                 </button>
            </div>
            
            <div className="flex-grow p-4 overflow-y-auto scrollbar-hide space-y-4">
                {messages.map(msg => <Message key={msg.id} message={msg} />)}
                {isLoading && (
                    <div className="flex items-end gap-2 justify-start">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center">
                            <Icon name="bot" className="w-5 h-5 text-white" />
                        </div>
                        <div className="px-4 py-3 rounded-2xl bg-white text-slate-700 rounded-bl-none border border-slate-200">
                             <div className="flex items-center space-x-1">
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0s' }}></span>
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                                <span className="w-2 h-2 bg-slate-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
                            </div>
                        </div>
                    </div>
                )}
                 {error && (
                     <div className="p-3 bg-red-100 border border-red-200 text-red-800 text-sm rounded-lg">
                         <p><span className="font-bold">Error:</span> {error.message}</p>
                     </div>
                 )}
                <div ref={messagesEndRef} />
            </div>

            <div className="flex-shrink-0 p-4 bg-white border-t border-slate-200">
                <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
                    <textarea
                        ref={textareaRef}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Ask me anything about farming..."
                        className="flex-1 px-4 py-4 bg-slate-100 border-slate-200 text-slate-700 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none scrollbar-hide max-h-32"
                        rows={1}
                        disabled={isLoading || !!error}
                    />
                    <button 
                        type="button" 
                        onClick={handleVoiceInput}
                        className={`text-slate-600 rounded-lg p-4 h-full flex items-center justify-center self-stretch transition-colors ${
                            isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-200 hover:bg-slate-300'
                        }`}
                        disabled={isLoading || !!error || !recognitionRef.current}
                        title={isListening ? "Stop listening" : "Use microphone"}
                    >
                        <Icon name="mic" className="w-6 h-6" />
                    </button>
                    <button type="submit" className="bg-green-600 text-white rounded-lg p-4 disabled:bg-green-300 disabled:cursor-not-allowed h-full flex items-center justify-center self-stretch" disabled={isLoading || !inputValue.trim() || !!error}>
                        <Icon name="send" className="w-6 h-6" />
                    </button>
                </form>
            </div>
            
            <ConfirmationModal
                isOpen={isClearModalOpen}
                onClose={() => setIsClearModalOpen(false)}
                onConfirm={clearChat}
                title="Clear Chat History"
            >
                Are you sure you want to delete this conversation? This action cannot be undone.
            </ConfirmationModal>
        </div>
    );
};

export default AiHelpPage;