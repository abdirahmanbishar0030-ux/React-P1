import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiSend, FiInbox, FiMail, FiCheckCircle, FiClock, FiStar, FiTrash2 } from 'react-icons/fi';
import { MdReply } from 'react-icons/md';

const Messages = () => {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCompose, setShowCompose] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [formData, setFormData] = useState({
    subject: '',
    message: ''
  });
  const [replyData, setReplyData] = useState({
    reply: ''
  });

  // Get current user
  useEffect(() => {
    const userData = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  // Fetch messages
  useEffect(() => {
    if (user) {
      fetchMessages();
    }
  }, [user]);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:3000/messages');
      const userMessages = response.data.filter(
        msg => msg.senderId === user.id || msg.receiverId === user.id
      );
      setMessages(userMessages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleReplyChange = (e) => {
    setReplyData({
      reply: e.target.value
    });
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    
    if (!formData.subject || !formData.message) {
      alert('Please fill in all fields');
      return;
    }

    try {
      // Get admin user (assuming admin has role 'admin')
      const adminResponse = await axios.get('http://localhost:3000/users?role=admin');
      const admin = adminResponse.data[0];

      const newMessage = {
        senderId: user.id,
        senderName: user.name,
        senderEmail: user.email,
        receiverId: admin.id,
        receiverName: admin.name,
        subject: formData.subject,
        message: formData.message,
        status: 'unread',
        createdAt: new Date().toISOString(),
        reply: null
      };

      await axios.post('http://localhost:3000/messages', newMessage);
      alert('Message sent successfully!');
      setFormData({ subject: '', message: '' });
      setShowCompose(false);
      fetchMessages();
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    }
  };

  const viewMessage = (message) => {
    setSelectedMessage(message);
    // Mark as read if user is receiver
    if (message.receiverId === user.id && message.status === 'unread') {
      markAsRead(message.id);
    }
  };

  const markAsRead = async (messageId) => {
    try {
      const message = messages.find(m => m.id === messageId);
      await axios.patch(`http://localhost:3000/messages/${messageId}`, {
        status: 'read'
      });
      fetchMessages();
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  const deleteMessage = async (messageId) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await axios.delete(`http://localhost:3000/messages/${messageId}`);
        alert('Message deleted successfully!');
        setSelectedMessage(null);
        fetchMessages();
      } catch (error) {
        console.error('Error deleting message:', error);
        alert('Failed to delete message.');
      }
    }
  };

  const sendReply = async () => {
    if (!replyData.reply.trim()) {
      alert('Please enter a reply');
      return;
    }

    try {
      await axios.patch(`http://localhost:3000/messages/${selectedMessage.id}`, {
        reply: replyData.reply,
        status: 'replied',
        updatedAt: new Date().toISOString()
      });
      alert('Reply sent successfully!');
      setReplyData({ reply: '' });
      fetchMessages();
      setSelectedMessage(null);
    } catch (error) {
      console.error('Error sending reply:', error);
      alert('Failed to send reply.');
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'unread':
        return <FiMail className="text-blue-500" />;
      case 'read':
        return <FiCheckCircle className="text-green-500" />;
      case 'replied':
        return <MdReply className="text-purple-500" />;
      default:
        return <FiClock className="text-gray-500" />;
    }
  };

  if (!user) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl text-gray-600">Please log in to view messages</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Messages</h1>
          <p className="text-gray-600 mt-1">Communicate with admin support</p>
        </div>
        <button
          onClick={() => setShowCompose(!showCompose)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          <FiSend size={18} />
          <span>New Message</span>
        </button>
      </div>

      {/* Compose Message Form */}
      {showCompose && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Compose New Message</h2>
          <form onSubmit={sendMessage}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter message subject"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Type your message here..."
                />
              </div>
              
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCompose(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  Send Message
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Messages List and Detail View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-md overflow-hidden">
          <div className="p-4 bg-gray-50 border-b">
            <h3 className="font-semibold text-gray-800">Conversations</h3>
          </div>
          
          {loading ? (
            <div className="p-8 text-center text-gray-500">Loading messages...</div>
          ) : messages.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <FiInbox className="mx-auto mb-2" size={40} />
              <p>No messages yet</p>
              <button
                onClick={() => setShowCompose(true)}
                className="mt-2 text-blue-600 hover:underline"
              >
                Send your first message
              </button>
            </div>
          ) : (
            <div className="divide-y max-h-[600px] overflow-y-auto">
              {messages.map((message) => (
                <div
                  key={message.id}
                  onClick={() => viewMessage(message)}
                  className={`p-4 cursor-pointer transition-colors ${
                    selectedMessage?.id === message.id
                      ? 'bg-blue-50'
                      : message.status === 'unread' && message.receiverId === user.id
                      ? 'bg-gray-50 hover:bg-gray-100'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        {getStatusIcon(message.status)}
                        <span className="font-semibold text-gray-800 text-sm">
                          {message.senderId === user.id ? 'To: ' + message.receiverName : 'From: ' + message.senderName}
                        </span>
                      </div>
                      <p className="font-medium text-gray-900 text-sm truncate">{message.subject}</p>
                      <p className="text-gray-600 text-xs mt-1 truncate">{message.message}</p>
                      <p className="text-gray-400 text-xs mt-1">
                        {new Date(message.createdAt).toLocaleString()}
                      </p>
                    </div>
                    {message.status === 'unread' && message.receiverId === user.id && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Message Detail View */}
        <div className="lg:col-span-2">
          {selectedMessage ? (
            <div className="bg-white rounded-lg shadow-md">
              <div className="p-4 border-b">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">{selectedMessage.subject}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      From: {selectedMessage.senderName} ({selectedMessage.senderEmail})
                    </p>
                    <p className="text-sm text-gray-500">
                      To: {selectedMessage.receiverName}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(selectedMessage.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteMessage(selectedMessage.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <FiTrash2 size={20} />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="bg-gray-50 rounded-md p-4 mb-4">
                  <p className="text-gray-800 whitespace-pre-wrap">{selectedMessage.message}</p>
                </div>
                
                {/* Reply Section */}
                {selectedMessage.reply && (
                  <div className="bg-blue-50 rounded-md p-4 mb-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <MdReply className="text-blue-600" />
                      <h4 className="font-semibold text-blue-800">Admin Reply:</h4>
                    </div>
                    <p className="text-gray-700 whitespace-pre-wrap">{selectedMessage.reply}</p>
                    <p className="text-xs text-gray-500 mt-2">
                      Replied on: {new Date(selectedMessage.updatedAt || selectedMessage.createdAt).toLocaleString()}
                    </p>
                  </div>
                )}
                
                {/* Reply Form (for users to reply to admin) */}
                {selectedMessage.receiverId === user.id && !selectedMessage.reply && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Reply to this message:</h4>
                    <textarea
                      value={replyData.reply}
                      onChange={handleReplyChange}
                      rows="3"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Type your reply here..."
                    />
                    <button
                      onClick={sendReply}
                      className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    >
                      Send Reply
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <FiMail className="mx-auto text-gray-400" size={48} />
              <p className="mt-2 text-gray-500">Select a message to view its content</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;