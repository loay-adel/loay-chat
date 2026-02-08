"use client"
import React, { useEffect, useState } from 'react'
import { Search, X, ChevronDown, ChevronUp, MoreVertical, Send, Phone, Video, Info, User, Plus, Users } from 'lucide-react';
import Image from 'next/image';
import { redirect } from 'next/navigation';
import { Input } from './ui/input';
import { Button } from './ui/button';

const Maincontent = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [activeChat, setActiveChat] = useState(null);
  const [expandedChat, setExpandedChat] = useState(null);
  const [showMiniChat, setShowMiniChat] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [newChatUsers, setNewChatUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [allUsers, setAllUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  // Fetch conversations and current user data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("auth_token");
        
        // Get current user from token (decode JWT or get from API)
        // For now, we'll try to get from localStorage or decode token
        const userData = localStorage.getItem("user_data");
        if (userData) {
          const parsedUser = JSON.parse(userData);
          setCurrentUser(parsedUser);
        }

        // Fetch conversations
        const convResponse = await fetch(`${apiUrl}/api/chat/conversations`, {
          method: "GET",
          headers: { 
            'Content-Type': "application/json",
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          },
        });
        
        if (convResponse.ok) {
          const convData = await convResponse.json();
          setConversations(convData || []);
        }

        // Fetch all users for new chat
        const usersResponse = await fetch(`${apiUrl}/api/users`, {
          method: "GET",
          headers: { 
            'Authorization': `Bearer ${token}`,
          },
        });
        
        if (usersResponse.ok) {
          const usersData = await usersResponse.json();
          setAllUsers(usersData || []);
        }

      } catch (error) {
        console.error("Error fetching data:", error);
        setConversations([]);
        setAllUsers([]);
      }
    };

    if (!isLoading) {
      fetchData();
    }
  }, [isLoading, apiUrl]);

  // Fetch messages for active chat
  useEffect(() => {
    const fetchMessages = async () => {
      if (!activeChat?._id) return;
      
      try {
        const token = localStorage.getItem("auth_token");
        const response = await fetch(`${apiUrl}/api/chat/conversation/${activeChat._id}/messages`, {
          method: "GET",
          headers: { 
            'Content-Type': "application/json",
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/json'
          },
        });
        
        if (response.ok) {
          const data = await response.json();
          setMessages(data || []);
        }
      } catch (error) {
        console.error("Error fetching messages:", error);
        setMessages([]);
      }
    };

    if (activeChat) {
      fetchMessages();
    }
  }, [activeChat, apiUrl]);

  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      fetch(`${apiUrl}/api/chat/conversation`, {
        method: "POST",
        headers: { 
          'Content-Type': "application/json",
          'Authorization': `Bearer ${token}`,
          'Accept': 'application/json'
        },
        body: JSON.stringify({}),
      }).catch(console.error);
    }
  }, [apiUrl]);

  useEffect(() => {    
    const token = localStorage.getItem("auth_token");
    if (token) {
      setIsLoading(false);
    } else {
      redirect("/login");
    }
  }, []);

  // Helper function to get the other participant in a conversation
  const getOtherParticipant = (conversation) => {
    if (!conversation?.participants || !Array.isArray(conversation.participants)) {
      return { name: "Unknown User", avatar: null };
    }
    
    // If we have currentUser, filter out current user
    if (currentUser?._id) {
      const other = conversation.participants.find(p => p?._id !== currentUser._id);
      return other || { name: "Unknown User", avatar: null };
    }
    
    // Otherwise return the first participant
    return conversation.participants[0] || { name: "Unknown User", avatar: null };
  };

  const handleAvatarClick = (chat) => {
    const otherParticipant = getOtherParticipant(chat);
    const chatWithName = { ...chat, name: otherParticipant.name, participant: otherParticipant };
    
    if (expandedChat?._id === chat._id) {
      setExpandedChat(null);
      setShowMiniChat(false);
    } else if (activeChat?._id === chat._id) {
      setExpandedChat(chatWithName);
      setShowMiniChat(true);
    } else {
      setActiveChat(chatWithName);
      setExpandedChat(null);
      setShowMiniChat(true);
    }
  };

  const openFullChat = () => {
    if (activeChat) {
      setExpandedChat(activeChat);
      setShowMiniChat(true);
    }
  };

  const closeMiniChat = () => {
    setExpandedChat(null);
    setShowMiniChat(false);
    setActiveChat(null);
  };

  // Create new conversation
  const createNewConversation = async (userId) => {
    try {
      const token = localStorage.getItem("auth_token");
      const response = await fetch(`${apiUrl}/api/chat/conversation`, {
        method: "POST",
        headers: { 
          'Content-Type': "application/json",
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ userId }),
      });

      if (response.ok) {
        const newConversation = await response.json();
        setConversations(prev => [newConversation, ...prev]);
        
        // Set this as active chat
        const otherParticipant = getOtherParticipant(newConversation);
        const chatWithName = { 
          ...newConversation, 
          name: otherParticipant.name, 
          participant: otherParticipant 
        };
        setActiveChat(chatWithName);
        setExpandedChat(null);
        setShowMiniChat(true);
        setShowNewChatModal(false);
        setSelectedUser(null);
        
        return newConversation;
      }
    } catch (error) {
      console.error("Error creating conversation:", error);
      alert("Failed to create conversation");
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!message.trim() || !activeChat) return;

    try {
      const token = localStorage.getItem("auth_token");
      
      // Send message via API
      const response = await fetch(`${apiUrl}/api/chat/message`, {
        method: "POST",
        headers: { 
          'Content-Type': "application/json",
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          conversationId: activeChat._id,
          text: message.trim()
        }),
      });

      if (response.ok) {
        const newMessage = await response.json();
        setMessages(prev => [...prev, newMessage]);
        setMessage("");
        
        // Update conversation's last message
        setConversations(prev => prev.map(conv => 
          conv._id === activeChat._id 
            ? { ...conv, lastMessage: message.trim() }
            : conv
        ));
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const formatTime = (dateString) => {
    if (!dateString) return "";
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffInHours = (now - date) / (1000 * 60 * 60);
      
      if (diffInHours < 24) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else if (diffInHours < 48) {
        return "Yesterday";
      } else {
        return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
      }
    } catch (error) {
      return "";
    }
  };

  const getFirstName = (name) => {
    if (!name) return "User";
    const parts = name.split(' ');
    return parts[0] || "User";
  };

  const filteredConversations = conversations.filter(conv => {
    if (!searchQuery) return true;
    const otherParticipant = getOtherParticipant(conv);
    return otherParticipant.name?.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Filter users excluding current user and already in conversations
  const availableUsers = allUsers.filter(user => {
    if (user._id === currentUser?._id) return false;
    // Check if user already has a conversation
    const hasConversation = conversations.some(conv => 
      conv.participants?.some(p => p._id === user._id)
    );
    return !hasConversation;
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-transparent border-t-blue-500 border-r-blue-400 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-20 h-20 border-4 border-transparent border-b-blue-300 border-l-blue-200 rounded-full animate-spin animation-delay-500"></div>
          </div>
          <p className="mt-4 text-gray-600 dark:text-gray-300 font-medium">Loading your messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800'>
      <div className='container mx-auto p-4 md:p-6 max-w-6xl'>
        
        {/* Top Avatar Circles with Extended Info */}
        <div className='mb-8'>
          <div className='flex justify-between items-center mb-6'>
            <div className='flex items-center gap-4'>
              <h1 className='text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                Messages
              </h1>
              <Button
                onClick={() => setShowNewChatModal(true)}
                className='bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white'
              >
                <Plus className='w-4 h-4 mr-2' />
                New Chat
              </Button>
            </div>
            
            <div className='relative'>
              <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5' />
              <Input 
                placeholder='Search messages...' 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className='pl-10 w-64 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-200 dark:border-gray-700'
              />
            </div>
          </div>
          
          {/* Avatar Circles Container */}
          <div className='relative mb-6'>
            <div className='flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide'>
              {/* New Chat Button */}
              <div className='flex flex-col items-center flex-shrink-0'>
                <Button
                  onClick={() => setShowNewChatModal(true)}
                  variant="outline"
                  className='w-14 h-14 rounded-full border-3 border-dashed border-gray-300 dark:border-gray-700 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-300'
                >
                  <Plus className='w-6 h-6 text-gray-500 dark:text-gray-400' />
                </Button>
                <p className='mt-2 text-sm font-medium text-gray-600 dark:text-gray-400'>
                  New
                </p>
              </div>
              
              {/* Existing Conversations */}
              {filteredConversations.length === 0 ? (
                <div className='text-gray-500 dark:text-gray-400 text-center py-8'>
                  No conversations yet
                </div>
              ) : (
                filteredConversations.map((chat) => {
                  const otherParticipant = getOtherParticipant(chat);
                  
                  return (
                    <div 
                      key={chat._id}
                      className={`flex flex-col items-center transition-all duration-300 flex-shrink-0 ${
                        activeChat?._id === chat._id ? 'z-10' : ''
                      }`}
                    >
                      {/* Avatar Button */}
                      <div 
                        className={`relative cursor-pointer transition-all duration-300 hover:scale-110 ${
                          activeChat?._id === chat._id 
                            ? 'ring-4 ring-blue-400 ring-offset-2 ring-offset-gray-100 dark:ring-offset-gray-800' 
                            : ''
                        }`}
                        onClick={() => handleAvatarClick(chat)}
                      >
                        <div className='relative'>
                          {otherParticipant.avatar ? (
                            <Image
                              src={otherParticipant.avatar}
                              alt={otherParticipant.name}
                              width={56}
                              height={56}
                              className='rounded-full border-3 border-white dark:border-gray-800 shadow-lg'
                            />
                          ) : (
                            <div className='w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center border-3 border-white dark:border-gray-800 shadow-lg'>
                              <User className='w-7 h-7 text-white' />
                            </div>
                          )}
                          <div className='absolute bottom-1 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800'></div>
                        </div>
                        {chat.unreadCount > 0 && (
                          <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-semibold'>
                            {chat.unreadCount}
                          </span>
                        )}
                      </div>
                      
                      {/* Extended Info (Shows on click) */}
                      {activeChat?._id === chat._id && (
                        <div className='mt-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-gray-200/50 dark:border-gray-700/50 w-48'>
                          <div className='flex justify-between items-start mb-2'>
                            <div>
                              <h3 className='font-semibold text-gray-900 dark:text-gray-100 truncate'>
                                {otherParticipant.name}
                              </h3>
                              <p className='text-sm text-gray-600 dark:text-gray-300 truncate mt-1'>
                                {chat.lastMessage || "Start a conversation"}
                              </p>
                            </div>
                            <span className='text-xs text-gray-500 dark:text-gray-400 flex-shrink-0'>
                              {formatTime(chat.updatedAt)}
                            </span>
                          </div>
                          
                          <button
                            onClick={openFullChat}
                            className='w-full mt-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-purple-600 transition-all flex items-center justify-center gap-2'
                          >
                            {expandedChat?._id === chat._id ? 'Minimize Chat' : 'Open Full Chat'}
                            {expandedChat?._id === chat._id ? (
                              <ChevronDown className='w-4 h-4' />
                            ) : (
                              <ChevronUp className='w-4 h-4' />
                            )}
                          </button>
                        </div>
                      )}
                      
                      {/* Name below avatar - FIXED: No div inside p */}
                      <p className={`mt-2 text-sm font-medium truncate max-w-20 ${
                        activeChat?._id === chat._id 
                          ? 'text-blue-600 dark:text-blue-400' 
                          : 'text-gray-600 dark:text-gray-400'
                      }`}>
                        {getFirstName(otherParticipant.name)}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Main Chat Area - Full Height */}
        <div className='h-[calc(100vh-240px)] rounded-2xl backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 overflow-hidden bg-gradient-to-b from-white/95 to-gray-50/95 dark:from-gray-800/95 dark:to-gray-900/95 shadow-xl'>
          {activeChat ? (
            <div className='h-full flex flex-col'>
              {/* Chat Header */}
              <div className='p-6 border-b border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-4'>
                    <div className='relative'>
                      {activeChat.participant?.avatar ? (
                        <Image
                          src={activeChat.participant.avatar}
                          alt={activeChat.name || "User"}
                          width={52}
                          height={52}
                          className='rounded-full border-3 border-white dark:border-gray-800'
                        />
                      ) : (
                        <div className='w-13 h-13 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center border-3 border-white dark:border-gray-800'>
                          <User className='w-6 h-6 text-white' />
                        </div>
                      )}
                      <div className='absolute bottom-1 right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800'></div>
                    </div>
                    <div>
                      <h2 className='font-bold text-2xl text-gray-900 dark:text-gray-100'>
                        {activeChat.name || "Unknown User"}
                      </h2>
                      {/* FIXED: No div inside p */}
                      <div className='text-sm text-green-500 flex items-center gap-2'>
                        <span className='flex items-center gap-1'>
                          <div className='w-2 h-2 bg-green-500 rounded-full'></div>
                          Online
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className='flex items-center gap-2'>
                    <button className='p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors'>
                      <Phone className='w-5 h-5 text-gray-600 dark:text-gray-400' />
                    </button>
                    <button className='p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors'>
                      <Video className='w-5 h-5 text-gray-600 dark:text-gray-400' />
                    </button>
                    <button className='p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors'>
                      <Info className='w-5 h-5 text-gray-600 dark:text-gray-400' />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages Area */}
              <div className='flex-1 overflow-y-auto p-6'>
                <div className='space-y-4'>
                  {messages.length === 0 ? (
                    <div className='flex flex-col items-center justify-center h-full text-gray-500 dark:text-gray-400'>
                      <Send className='w-12 h-12 mb-4 opacity-50' />
                      <p className='text-lg'>Start a conversation with {activeChat.name || "this user"}</p>
                      <p className='text-sm mt-2'>Send your first message below</p>
                    </div>
                  ) : (
                    <div className='space-y-4'>
                      {messages.map((msg) => (
                        <div 
                          key={msg._id} 
                          className={`flex ${msg.senderId?._id === currentUser?._id ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[70%] ${msg.senderId?._id === currentUser?._id ? '' : 'flex items-end gap-2'}`}>
                            {msg.senderId?._id !== currentUser?._id && (
                              msg.senderId?.avatar ? (
                                <Image
                                  src={msg.senderId.avatar}
                                  alt={msg.senderId.name || "User"}
                                  width={32}
                                  height={32}
                                  className='rounded-full'
                                />
                              ) : (
                                <div className='w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center'>
                                  <User className='w-4 h-4 text-white' />
                                </div>
                              )
                            )}
                            <div className={`
                              ${msg.senderId?._id === currentUser?._id 
                                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl rounded-br-none' 
                                : 'bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-none'
                              } px-4 py-3
                            `}>
                              <p className={msg.senderId?._id === currentUser?._id ? 'text-white' : 'text-gray-800 dark:text-gray-200'}>
                                {msg.text}
                              </p>
                              <span className={`text-xs mt-1 block ${msg.senderId?._id === currentUser?._id ? 'text-blue-100' : 'text-gray-500'}`}>
                                {formatTime(msg.createdAt)}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Message Input */}
              <form onSubmit={sendMessage} className='p-6 border-t border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-r from-white to-gray-50 dark:from-gray-800 dark:to-gray-900'>
                <div className='flex items-center gap-3'>
                  <div className='flex-1'>
                    <Input
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder='Type your message here...'
                      className='w-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 h-12 text-lg rounded-xl'
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={!message.trim()}
                    className='p-4 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-lg'
                  >
                    <Send className='w-6 h-6 text-white' />
                  </button>
                </div>
                <p className='text-xs text-gray-500 dark:text-gray-400 mt-2 text-center'>
                  Press Enter to send • Shift + Enter for new line
                </p>
              </form>
            </div>
          ) : (
            <div className='h-full flex flex-col items-center justify-center p-8'>
              <div className='w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center'>
                <div className='w-24 h-24 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-full flex items-center justify-center'>
                  <Send className='w-12 h-12 text-blue-500 dark:text-blue-400' />
                </div>
              </div>
              <h3 className='text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-3'>
                Welcome to Messages
              </h3>
              <p className='text-gray-600 dark:text-gray-400 text-center max-w-md mb-8'>
                {conversations.length > 0 
                  ? 'Click on any contact above to start a conversation. Your messages will appear here.'
                  : 'Click "New Chat" to start your first conversation!'}
              </p>
              {conversations.length > 0 && (
                <div className='flex items-center gap-4'>
                  {conversations.slice(0, 3).map((chat) => {
                    const participant = getOtherParticipant(chat);
                    
                    return (
                      <button
                        key={chat._id}
                        onClick={() => handleAvatarClick(chat)}
                        className='flex flex-col items-center gap-2 p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors'
                      >
                        {participant.avatar ? (
                          <Image
                            src={participant.avatar}
                            alt={participant.name}
                            width={48}
                            height={48}
                            className='rounded-full'
                          />
                        ) : (
                          <div className='w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center'>
                            <User className='w-6 h-6 text-white' />
                          </div>
                        )}
                        <span className='text-sm font-medium text-gray-700 dark:text-gray-300'>
                          {getFirstName(participant.name)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* New Chat Modal */}
        {showNewChatModal && (
          <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4'>
            <div className='bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md shadow-2xl'>
              <div className='p-6 border-b border-gray-200 dark:border-gray-700'>
                <div className='flex items-center justify-between'>
                  <h3 className='text-xl font-semibold text-gray-900 dark:text-gray-100'>
                    Start New Chat
                  </h3>
                  <button
                    onClick={() => {
                      setShowNewChatModal(false);
                      setSelectedUser(null);
                    }}
                    className='p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg'
                  >
                    <X className='w-5 h-5 text-gray-500 dark:text-gray-400' />
                  </button>
                </div>
              </div>
              
              <div className='p-6 max-h-96 overflow-y-auto'>
                {availableUsers.length === 0 ? (
                  <div className='text-center py-8 text-gray-500 dark:text-gray-400'>
                    <Users className='w-12 h-12 mx-auto mb-4 opacity-50' />
                    <p>No users available to chat with</p>
                  </div>
                ) : (
                  <div className='space-y-2'>
                    {availableUsers.map((user) => (
                      <div
                        key={user._id}
                        className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedUser?._id === user._id
                            ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700'
                            : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                        onClick={() => setSelectedUser(user)}
                      >
                        {user.avatar ? (
                          <Image
                            src={user.avatar}
                            alt={user.name}
                            width={40}
                            height={40}
                            className='rounded-full'
                          />
                        ) : (
                          <div className='w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center'>
                            <User className='w-5 h-5 text-white' />
                          </div>
                        )}
                        <div>
                          <h4 className='font-medium text-gray-900 dark:text-gray-100'>
                            {user.name}
                          </h4>
                          <p className='text-sm text-gray-500 dark:text-gray-400'>
                            {user.email || user.username}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              
              <div className='p-6 border-t border-gray-200 dark:border-gray-700'>
                <Button
                  onClick={() => selectedUser && createNewConversation(selectedUser._id)}
                  disabled={!selectedUser}
                  className='w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white'
                >
                  Start Chat with {selectedUser?.name || "User"}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Mini Chat Popup */}
        {showMiniChat && expandedChat && (
          <div className='fixed bottom-4 right-4 z-50 w-96 transition-all duration-300'>
            <div className='bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 overflow-hidden backdrop-blur-sm'>
              
              {/* Mini Chat Header */}
              <div className='p-4 flex items-center justify-between border-b border-gray-200/50 dark:border-gray-700/50'>
                <div className='flex items-center gap-3'>
                  {expandedChat.participant?.avatar ? (
                    <Image
                      src={expandedChat.participant.avatar}
                      alt={expandedChat.name || "User"}
                      width={40}
                      height={40}
                      className='rounded-full border-2 border-white dark:border-gray-800'
                    />
                  ) : (
                    <div className='w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center border-2 border-white dark:border-gray-800'>
                      <User className='w-5 h-5 text-white' />
                    </div>
                  )}
                  <div>
                    <h3 className='font-semibold text-gray-900 dark:text-gray-100'>
                      {expandedChat.name || "Unknown"}
                    </h3>
                    <p className='text-sm text-gray-500 dark:text-gray-400'>Active now</p>
                  </div>
                </div>
                <div className='flex items-center gap-2'>
                  <button className='p-1 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 rounded-lg'>
                    <Phone className='w-4 h-4 text-gray-500 dark:text-gray-400' />
                  </button>
                  <button 
                    onClick={closeMiniChat}
                    className='p-1 hover:bg-gray-200/50 dark:hover:bg-gray-700/50 rounded-lg'
                  >
                    <X className='w-4 h-4 text-gray-500 dark:text-gray-400' />
                  </button>
                </div>
              </div>

              {/* Mini Chat Messages */}
              <div className='h-64 overflow-y-auto p-4 space-y-3'>
                {messages.slice(-3).map((msg) => (
                  <div 
                    key={msg._id} 
                    className={`flex ${msg.senderId?._id === currentUser?._id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] ${msg.senderId?._id === currentUser?._id 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-2xl rounded-br-none' 
                      : 'bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-none'
                    } px-3 py-2`}>
                      <p className='text-sm'>{msg.text}</p>
                      <span className={`text-xs mt-1 block ${msg.senderId?._id === currentUser?._id ? 'text-blue-100' : 'text-gray-500'}`}>
                        {formatTime(msg.createdAt)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Mini Chat Input */}
              <form onSubmit={sendMessage} className='p-4 border-t border-gray-200/50 dark:border-gray-700/50'>
                <div className='flex items-center gap-2'>
                  <Input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder='Type a quick reply...'
                    className='flex-1 text-sm bg-white/80 dark:bg-gray-800/80 rounded-lg'
                    size="sm"
                  />
                  <button 
                    type="submit"
                    disabled={!message.trim()}
                    className='p-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed'
                  >
                    <Send className='w-4 h-4 text-white' />
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Maincontent