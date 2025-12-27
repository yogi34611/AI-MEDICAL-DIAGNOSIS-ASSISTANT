import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader, RotateCcw } from 'lucide-react';
import { sendMessageToGroq, initializeChat, resetConversation } from '../services/groqService';

const ChatInterface = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      content: 'Hello! I\'m MediAid Navigator, your AI medical assistant. Please describe your symptoms, and I\'ll help you understand them better through a few questions. Remember, I\'m here to assist, but always consult with a healthcare professional for proper medical diagnosis and treatment.',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    initializeChat();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages([...messages, userMessage]);
    const currentInput = inputMessage;
    setInputMessage('');
    setIsTyping(true);
    setError(null);

    try {
      // Call Groq API
      console.log("Calling Groq API with:", currentInput);
      const response = await sendMessageToGroq(currentInput);
      console.log("Got response:", response);
      
      const assistantMessage = {
        id: messages.length + 2,
        type: 'assistant',
        content: response,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      console.error("Chat error:", err);
      setError(err.message || 'Sorry, I encountered an error. Please try again.');
      const errorMessage = {
        id: messages.length + 2,
        type: 'assistant',
        content: `I apologize, but I'm having trouble connecting right now. Error: ${err.message}. Please check the console for more details.`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleResetConversation = () => {
    resetConversation();
    setMessages([
      {
        id: 1,
        type: 'assistant',
        content: 'Hello! I\'m MediAid Navigator, your AI medical assistant. Please describe your symptoms, and I\'ll help you understand them better through a few questions. Remember, I\'m here to assist, but always consult with a healthcare professional for proper medical diagnosis and treatment.',
        timestamp: new Date()
      }
    ]);
    setError(null);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="chat-interface">
      <div className="chat-header">
        <div>
          <h2>Medical Consultation</h2>
          <p className="chat-subtitle">AI-powered symptom analysis</p>
        </div>
        <button className="reset-button" onClick={handleResetConversation} title="Start new conversation">
          <RotateCcw size={20} />
          <span>New Chat</span>
        </button>
      </div>

      <div className="messages-container">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.type === 'user' ? 'message-user' : 'message-assistant'}`}
          >
            <div className="message-avatar">
              {message.type === 'assistant' ? '🏥' : '👤'}
            </div>
            <div className="message-content">
              <div className="message-text">{message.content}</div>
              <div className="message-time">{formatTime(message.timestamp)}</div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="message message-assistant">
            <div className="message-avatar">🏥</div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form className="chat-input-container" onSubmit={handleSendMessage}>
        <input
          type="text"
          className="chat-input"
          placeholder="Describe your symptoms..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          disabled={isTyping}
        />
        <button 
          type="submit" 
          className="send-button"
          disabled={isTyping || !inputMessage.trim()}
        >
          {isTyping ? <Loader className="spin" size={20} /> : <Send size={20} />}
        </button>
      </form>

      <div className="disclaimer">
        <strong>Disclaimer:</strong> This AI assistant is for informational purposes only and should not replace professional medical advice.
      </div>
    </div>
  );
};

export default ChatInterface;
