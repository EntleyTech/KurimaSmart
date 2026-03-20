import { useState, useCallback, useRef, useEffect } from 'react';
import { Chat, Content } from "@google/genai";
import { createChatSession } from '../services/geminiService';
import { ChatMessage } from '../types';

const getInitialMessage = (): ChatMessage => ({
    id: 'init',
    text: "Hello! I am KurimaSmart, your smart farming assistant. How can I help you with your farming today?",
    isUser: false,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
});


export const useChat = () => {
    const [messages, setMessages] = useState<ChatMessage[]>(() => {
        try {
            const savedHistory = localStorage.getItem('chatHistory');
            if (savedHistory) {
                const parsed = JSON.parse(savedHistory);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    return parsed;
                }
            }
        } catch (e) {
            console.error("Failed to load chat history:", e);
            localStorage.removeItem('chatHistory');
        }
        return [getInitialMessage()];
    });
    
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const chatRef = useRef<Chat | null>(null);

    // Save chat history to localStorage whenever it changes
    useEffect(() => {
        // Only save if there's an actual conversation (more than the initial greeting)
        if (messages.length > 1) {
            localStorage.setItem('chatHistory', JSON.stringify(messages));
        }
    }, [messages]);


    // Initialize the chat session with history from localStorage
    useEffect(() => {
        if (!chatRef.current) {
            try {
                // Convert stored messages to the format the API expects for history.
                // The AI's initial greeting should not be part of the history context.
                const historyForAI: Content[] = messages
                    .slice(1) // Skip the initial "Hello!" message
                    .map(msg => ({
                        role: msg.isUser ? 'user' : 'model',
                        parts: [{ text: msg.text }],
                    }));

                chatRef.current = createChatSession(historyForAI);
            } catch (e) {
                console.error(e);
                const err = e instanceof Error ? e : new Error("Failed to initialize AI Assistant.");
                if (err.message.includes('API key')) {
                    setError(new Error("Gemini API key not provided. The AI Assistant will not be available."));
                } else {
                    setError(err);
                }
            }
        }
    }, []); // This effect should only run ONCE on mount.

    const sendMessage = useCallback(async (text: string) => {
        if (!text.trim() || !chatRef.current) {
            if (!chatRef.current) {
                setError(new Error("AI Assistant is not available. Please ensure your API key is set."));
            }
            return;
        }

        const userMessage: ChatMessage = {
            id: Date.now().toString(),
            text,
            isUser: true,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);
        setError(null);
        
        const aiMessageId = (Date.now() + 1).toString();
        const placeholderAiMessage: ChatMessage = {
            id: aiMessageId,
            text: '', // Start with empty text for streaming
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(prev => [...prev, placeholderAiMessage]);


        try {
            const stream = await chatRef.current.sendMessageStream({ message: text });
            
            let fullResponse = '';
            for await (const chunk of stream) {
                const chunkText = chunk.text;
                fullResponse += chunkText;
                
                // Update the last message in the state with the appended text
                setMessages(prev => prev.map(msg => 
                    msg.id === aiMessageId ? { ...msg, text: fullResponse } : msg
                ));
            }

        } catch (e) {
            const err = e instanceof Error ? e : new Error('An unknown error occurred.');
            console.error("Gemini request failed:", err);

            let errorMessage = "Sorry, I'm having trouble connecting. Please check your connection and try again later.";
            if (err.message?.toLowerCase().includes('api key not valid')) {
                errorMessage = "Your Gemini API key is not valid. Please check your configuration and refresh the page.";
            } else if (err.message?.toLowerCase().includes('failed to fetch')) {
                 errorMessage = "A network error occurred. Please check your internet connection and try again.";
            }
            
            // Update the placeholder message to show the error
            setMessages(prev => prev.map(msg => 
                msg.id === aiMessageId ? { ...msg, text: errorMessage } : msg
            ));
        } finally {
            setIsLoading(false);
        }
    }, []);

    const clearChat = useCallback(() => {
        localStorage.removeItem('chatHistory');
        setMessages([getInitialMessage()]);
        try {
            // Re-initialize with an empty history
            chatRef.current = createChatSession();
            setError(null);
        } catch (e) {
            console.error("Failed to re-initialize chat session:", e);
            const err = e instanceof Error ? e : new Error("Failed to clear chat session.");
            setError(err);
        }
    }, []);

    return { messages, isLoading, error, sendMessage, clearChat };
};