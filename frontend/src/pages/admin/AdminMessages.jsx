import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiMail, FiCheckCircle, FiTrash2, FiClock, FiInbox, FiSend } from 'react-icons/fi';
import { MdReply } from 'react-icons/md';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:3000/messages');
      setMessages(response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (messageId) => {
    try {
      await axios.patch(`http://localhost:3000/messages/${messageId}`, {
        status: 'read'
      });
      fetchMessages();
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  const sendReply = async (messageId) => {
    if (!replyText.trim()) {
      alert('Please enter a reply');
      return;
    }

    try {
      await axios.patch(`http://localhost:3000/messages/${messageId}`, {
        reply: replyText,
        status: 'replied',
        updatedAt: new Date().toISOString()
      });
      alert('Reply sent successfully!');
      setReplyText('');
      fetchMessages();
      setSelectedMessage(null);
    } catch (error) {
      console.error('Error sending reply:', error);
      alert('Failed to send reply.');
    }
  };

  const deleteMessage = async (messageId) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await axios.delete(`http://localhost:3000/messages/${messageId}`);
        alert('Message deleted successfully!');
        fetchMessages();
        setSelectedMessage(null);
      } catch (error) {
        console.error('Error deleting message:', error);
      }
    }
  };

  const getStatusBadge = (status) => {
    switch(status) {
      case 'unread':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">Unread</span>;
      case 'read':
        return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Read</span>;
      case 'replied':
        return <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">Replied</span>;
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">Unknown</span>;
    }
  };

  const unreadCount = messages.filter(m => m.status === 'unread').length;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Loading messages...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">User Messages</h1>
          <p className="text-gray-600 mt-1">
            {unreadCount} unread message{unreadCount !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 bg-gray-50 border-b">
            <h3 className="font-semibold text-gray-800">All Messages</h3>
          </div>
          
          {messages.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <FiInbox className="mx-auto mb-2" size={40} />
              <p>No messages yet</p>
            </div>
          ) : (
            <div className="divide-y max-h-[600px] overflow-y-auto">
              {messages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => {
                    setSelectedMessage(message);
                    if (message.status === 'unread') markAsRead(message.id);
                  }}
                  className={`p-4 cursor-pointer transition-colors ${
                    selectedMessage?.id === message.id
                      ? 'bg-purple-50'
                      : message.status === 'unread'
                      ? 'bg-blue-50 hover:bg-blue-100'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-semibold text-gray-800 text-sm">{message.senderName}</p>
                        {getStatusBadge(message.status)}
                      </div>
                      <p className="font-medium text-gray-900 text-sm">{message.subject}</p>
                      <p className="text-gray-600 text-xs mt-1 truncate">{message.message}</p>
                      <p className="text-gray-400 text-xs mt-2">
                        {new Date(message.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Message Detail and Reply */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <div className="bg-white rounded-lg shadow-md">
              <div className="p-4 border-b">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{selectedMessage.subject}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      From: {selectedMessage.senderName} ({selectedMessage.senderEmail})
                    </p>
                    <p className="text-sm text-gray-600">
                      To: {selectedMessage.receiverName}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(selectedMessage.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    {getStatusBadge(selectedMessage.status)}
                    <button
                      onClick={() => deleteMessage(selectedMessage.id)}
                      className="text-red-600 hover:text-red-700 transition-colors"
                      title="Delete message"
                    >
                      <FiTrash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="bg-gray-50 rounded-md p-4 mb-4">
                  <p className="text-gray-800 whitespace-pre-wrap leading-relaxed">
                    {selectedMessage.message}
                  </p>
                </div>
                
                {/* Show existing reply */}
                {selectedMessage.reply && (
                  <div className="bg-green-50 rounded-md p-4 mb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <MdReply className="text-green-600" />
                      <h4 className="font-semibold text-green-800">Your Reply:</h4>
                    </div>
                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
                      {selectedMessage.reply}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      Replied on: {new Date(selectedMessage.updatedAt || selectedMessage.createdAt).toLocaleString()}
                    </p>
                  </div>
                )}
                
                {/* Reply Form - Only show if not already replied */}
                {!selectedMessage.reply && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <FiSend className="mr-2" /> Reply to this message:
                    </h4>
                    <textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      rows="4"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-purple-500 focus:border-purple-500"
                      placeholder="Type your reply here..."
                    />
                    <button
                      onClick={() => sendReply(selectedMessage.id)}
                      className="mt-2 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors flex items-center space-x-2"
                    >
                      <FiSend size={16} />
                      <span>Send Reply</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <FiMail className="mx-auto text-gray-400" size={48} />
              <p className="mt-2 text-gray-500">Select a message to view and reply</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminMessages;