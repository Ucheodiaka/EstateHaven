import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Send,
  MessageSquare,
  Bot,
  Building2,
  Phone,
  ShieldCheck,
  CheckCheck
} from 'lucide-react';

export const MessagingModal: React.FC = () => {
  const {
    t,
    activeModal,
    setActiveModal,
    conversations,
    messages,
    activeConversationId,
    setActiveConversationId,
    sendMessage,
    simulateAgentReply,
    currentUser
  } = useApp();

  const [inputMessage, setInputMessage] = useState('');

  if (activeModal !== 'messages') return null;

  const activeConv = conversations.find(c => c.id === activeConversationId) || conversations[0];
  const activeMessages = messages.filter(m => m.conversationId === activeConv?.id);

  const quickInquiries = [
    "Is this property still available?",
    "Can I schedule a viewing this weekend?",
    "Are pets allowed on this lease?",
    "What utilities are included in the price?"
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || !activeConv) return;
    sendMessage(activeConv.id, inputMessage);
    setInputMessage('');
  };

  const handleQuickSend = (text: string) => {
    if (!activeConv) return;
    sendMessage(activeConv.id, text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#0d0d0d] rounded-3xl shadow-2xl border border-[#1a1a1a] w-full max-w-4xl h-[85vh] flex overflow-hidden text-[#e0e0e0]">
        
        {/* Left Sidebar: Conversations List */}
        <div className="w-80 border-r border-[#1f1f1f] flex flex-col shrink-0 bg-[#080808]">
          
          <div className="p-4 border-b border-[#1f1f1f] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#d4af37]" />
              <h3 className="font-serif font-bold text-sm text-[#e0e0e0]">
                {t.inbox}
              </h3>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-[#151515]">
            {conversations.length === 0 ? (
              <div className="p-6 text-center text-xs text-[#666666]">
                No active conversations yet.
              </div>
            ) : (
              conversations.map(conv => {
                const isSelected = conv.id === activeConv?.id;
                return (
                  <button
                    key={conv.id}
                    onClick={() => setActiveConversationId(conv.id)}
                    className={`w-full p-3.5 text-left flex items-start gap-3 transition-colors ${
                      isSelected
                        ? 'bg-[#1a1810] border-l-4 border-[#d4af37]'
                        : 'hover:bg-[#121212]'
                    }`}
                  >
                    <img
                      src={conv.participantAvatar}
                      alt={conv.participantName}
                      className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-[#d4af37]/40"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-[#e0e0e0] truncate">
                          {conv.participantName}
                        </span>
                        <span className="text-[10px] text-[#666666] shrink-0">
                          {conv.lastMessageTime}
                        </span>
                      </div>

                      <p className="text-[11px] font-semibold text-[#d4af37] truncate mt-0.5">
                        {conv.propertyTitle}
                      </p>

                      <p className="text-xs text-[#888888] truncate mt-0.5">
                        {conv.lastMessage}
                      </p>
                    </div>
                  </button>
                );
              })
            )}
          </div>

        </div>

        {/* Right Area: Active Chat Thread */}
        <div className="flex-1 flex flex-col bg-[#0d0d0d] min-w-0">
          
          {/* Thread Header */}
          {activeConv ? (
            <>
              <div className="p-4 border-b border-[#1f1f1f] flex items-center justify-between shrink-0 bg-[#080808]">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={activeConv.propertyImage}
                    alt={activeConv.propertyTitle}
                    className="w-10 h-10 rounded-xl object-cover shrink-0 border border-[#222222]"
                  />
                  <div className="min-w-0">
                    <h4 className="text-xs font-serif font-bold text-[#e0e0e0] truncate">
                      {activeConv.propertyTitle}
                    </h4>
                    <p className="text-[11px] text-[#888888] flex items-center gap-1">
                      <span className="font-bold text-[#d4af37]">₦{activeConv.propertyPrice.toLocaleString()}{activeConv.propertyListingType === 'rent' ? '/mo' : ''}</span>
                      <span>• Contacting {activeConv.participantName} ({activeConv.participantRole})</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => simulateAgentReply(activeConv.id)}
                    className="px-3 py-1.5 bg-[#1a1810] hover:bg-[#252215] text-[#d4af37] border border-[#d4af37]/30 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.instantResponseSim}</span>
                  </button>

                  <button
                    onClick={() => setActiveModal('none')}
                    className="p-1.5 text-[#666666] hover:text-white rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#0a0a0a]">
                {activeMessages.map(msg => {
                  const isMe = msg.senderId === currentUser.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex items-end gap-2 ${isMe ? 'justify-end' : 'justify-start'}`}
                    >
                      {!isMe && (
                        <img
                          src={msg.senderAvatar}
                          alt={msg.senderName}
                          className="w-7 h-7 rounded-full object-cover shrink-0 ring-1 ring-[#333333]"
                        />
                      )}

                      <div
                        className={`max-w-[75%] p-3 rounded-2xl text-xs leading-relaxed shadow-sm ${
                          isMe
                            ? 'bg-[#d4af37] text-black font-semibold rounded-br-none'
                            : 'bg-[#151515] text-[#e0e0e0] rounded-bl-none border border-[#222222]'
                        }`}
                      >
                        <p>{msg.text}</p>
                        <span
                          className={`text-[9px] block text-right mt-1 opacity-70 ${
                            isMe ? 'text-black/70' : 'text-[#777777]'
                          }`}
                        >
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quick Inquiry Prompts */}
              <div className="px-4 py-2 border-t border-[#1a1a1a] bg-[#080808] flex items-center gap-2 overflow-x-auto">
                <span className="text-[10px] font-bold text-[#666666] uppercase tracking-wider shrink-0">
                  {t.quickQuestions}
                </span>
                {quickInquiries.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickSend(q)}
                    className="px-2.5 py-1 bg-[#121212] border border-[#222222] rounded-lg text-[11px] font-semibold text-[#a0a0a0] hover:border-[#d4af37] hover:text-[#d4af37] shrink-0 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSend} className="p-3 border-t border-[#1f1f1f] flex items-center gap-2 bg-[#080808]">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={e => setInputMessage(e.target.value)}
                  placeholder={t.typeMessage}
                  className="flex-1 p-2.5 bg-[#0a0a0a] border border-[#222222] rounded-xl text-xs font-medium text-[#e0e0e0] focus:border-[#d4af37]/50 focus:outline-none"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-[#d4af37] hover:bg-[#c5a028] text-black rounded-xl shadow-md transition-all shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-6 text-[#666666] text-xs">
              Select a conversation to start messaging.
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
