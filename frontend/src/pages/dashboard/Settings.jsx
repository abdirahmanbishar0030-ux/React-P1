// src/pages/Settings.jsx
import React, { useState, useEffect, createContext, useContext } from 'react';
import { 
  FiUser, FiLock, FiBell, FiMonitor, FiDatabase, 
  FiShield, FiMail, FiPhone, FiSave, FiRefreshCw,
  FiGlobe, FiMoon, FiSun, FiCheckCircle, FiAlertCircle,
  FiKey, FiLogOut, FiTrash2, FiEye, FiEyeOff,
  FiChevronRight, FiSliders, FiUserCheck, FiPlus,
  FiEdit2, FiX, FiUsers, FiSearch, FiFilter, FiMoreVertical
} from 'react-icons/fi';

// ==================== CUSTOM HOOKS ====================

// Local storage hook
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
};

// Toast notification hook
const useToast = () => {
  const [toast, setToast] = useState(null);
  
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };
  
  return { toast, showToast };
};

// Settings context for better state management
const SettingsContext = createContext();

// ==================== COMPONENTS ====================

// Toast Notification Component
const Toast = ({ message, type }) => {
  const icons = {
    success: <FiCheckCircle className="text-green-500" size={20} />,
    error: <FiAlertCircle className="text-red-500" size={20} />,
    warning: <FiAlertCircle className="text-yellow-500" size={20} />
  };
  
  return (
    <div className={`fixed top-20 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg animate-slide-in ${
      type === 'success' ? 'bg-green-50 border border-green-200' :
      type === 'error' ? 'bg-red-50 border border-red-200' : 'bg-yellow-50 border border-yellow-200'
    }`}>
      {icons[type]}
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
};

// Tab Button Component
const TabButton = ({ id, icon: Icon, label, activeTab, setActiveTab, badge }) => (
  <button
    onClick={() => setActiveTab(id)}
    className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
      activeTab === id
        ? 'bg-blue-50 text-blue-600 border-r-4 border-blue-600'
        : 'text-gray-600 hover:bg-gray-50'
    }`}
  >
    <div className="flex items-center gap-3">
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </div>
    {badge && (
      <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">{badge}</span>
    )}
  </button>
);

// Setting Section Component
const SettingSection = ({ title, description, children, actions }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6 transition-all hover:shadow-md">
    <div className="flex justify-between items-start mb-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
    {children}
  </div>
);

// Input Field Component
const InputField = ({ label, name, value, onChange, type = 'text', placeholder, icon: Icon, error, required, disabled }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {Icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
          <Icon size={18} />
        </div>
      )}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full ${Icon ? 'pl-10' : 'pl-3'} pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
          error ? 'border-red-500' : 'border-gray-300'
        } ${disabled ? 'bg-gray-50 cursor-not-allowed' : ''}`}
      />
    </div>
    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
  </div>
);

// Toggle Switch Component
const ToggleSwitch = ({ label, description, enabled, onChange, disabled }) => (
  <div className={`flex items-center justify-between py-3 ${disabled ? 'opacity-50' : ''}`}>
    <div>
      <p className="text-sm font-medium text-gray-700">{label}</p>
      {description && <p className="text-xs text-gray-500">{description}</p>}
    </div>
    <button
      onClick={() => !disabled && onChange(!enabled)}
      disabled={disabled}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        enabled ? 'bg-blue-600' : 'bg-gray-300'
      } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
);

// Select Field Component
const SelectField = ({ label, value, onChange, options, description }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      {options.map(option => (
        <option key={option.value} value={option.value}>{option.label}</option>
      ))}
    </select>
    {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
  </div>
);

// Team Member Card Component
const TeamMemberCard = ({ member, onEdit, onDelete }) => (
  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all group">
    <div className="flex items-center gap-4">
      <div className="text-4xl">{member.avatar || '👤'}</div>
      <div>
        <h3 className="font-semibold text-gray-800">{member.name}</h3>
        <p className="text-sm text-gray-500">{member.role}</p>
        <p className="text-xs text-gray-400">{member.email}</p>
        {member.phone && <p className="text-xs text-gray-400">{member.phone}</p>}
      </div>
    </div>
    <div className="flex items-center gap-2">
      <span className={`text-xs px-2 py-1 rounded-full ${
        member.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
      }`}>
        {member.status}
      </span>
      <button
        onClick={() => onEdit(member)}
        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition opacity-0 group-hover:opacity-100"
      >
        <FiEdit2 size={16} />
      </button>
      <button
        onClick={() => onDelete(member.id)}
        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition opacity-0 group-hover:opacity-100"
      >
        <FiTrash2 size={16} />
      </button>
    </div>
  </div>
);

// Modal Component
const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;
  
  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl'
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className={`bg-white rounded-xl ${sizes[size]} w-full max-h-[90vh] overflow-y-auto animate-scale-in`}>
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-800">{title}</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition">
              <FiX size={20} />
            </button>
          </div>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

// ==================== MAIN SETTINGS COMPONENT ====================

const Settings = () => {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem('activeSettingsTab') || 'profile';
  });
  
  const [loading, setLoading] = useState(false);
  const { toast, showToast } = useToast();
  
  // Profile Settings
  const [profile, setProfile] = useLocalStorage('userProfile', {
    name: 'Abdirahman Mohamed',
    email: 'abdirahman@example.com',
    phone: '+252 61 2345678',
    bio: 'Lead developer with 7+ years of experience in full-stack development',
    company: 'Somali Tech Solutions',
    role: 'Lead Developer',
    location: 'Mogadishu, Somalia',
    website: 'https://abdirahman.dev',
    avatar: '👨',
    socialLinks: {
      github: 'https://github.com/abdirahman',
      linkedin: 'https://linkedin.com/in/abdirahman',
      twitter: 'https://twitter.com/abdirahman'
    }
  });
  
  // Security Settings
  const [security, setSecurity] = useLocalStorage('securitySettings', {
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
    twoFactorEnabled: false,
    sessionTimeout: '30',
    lastLogin: new Date().toISOString(),
    devices: [
      { name: 'Chrome on Windows', location: 'Mogadishu, Somalia', lastActive: '2024-01-15', current: true },
      { name: 'Safari on iPhone', location: 'Mogadishu, Somalia', lastActive: '2024-01-14', current: false }
    ]
  });
  
  // Team Members
  const [teamMembers, setTeamMembers] = useLocalStorage('teamMembers', [
    { id: 1, name: 'Abdirahman Mohamed', email: 'abdirahman@example.com', role: 'Lead Developer', phone: '+252 61 2345678', avatar: '👨', status: 'active', joinDate: '2024-01-15' },
    { id: 2, name: 'Zakaria Hassan', email: 'zakaria@example.com', role: 'UI/UX Designer', phone: '+252 61 3456789', avatar: '👨', status: 'active', joinDate: '2024-02-20' },
    { id: 3, name: 'Hassan Ali', email: 'hassan@example.com', role: 'Backend Developer', phone: '+252 61 4567890', avatar: '👨', status: 'active', joinDate: '2024-01-10' },
    { id: 4, name: 'Farhan Ahmed', email: 'farhan@example.com', role: 'Project Manager', phone: '+252 61 5678901', avatar: '👨', status: 'inactive', joinDate: '2024-03-05' }
  ]);
  
  // Notification Settings
  const [notifications, setNotifications] = useLocalStorage('notificationSettings', {
    emailNotifications: true,
    pushNotifications: true,
    projectUpdates: true,
    taskReminders: true,
    teamMentions: true,
    weeklyReports: false,
    marketingEmails: false,
    soundEnabled: true,
    desktopBanners: true
  });
  
  // Appearance Settings
  const [appearance, setAppearance] = useLocalStorage('appearanceSettings', {
    theme: 'light',
    compactMode: false,
    fontSize: 'medium',
    animations: true,
    sidebarCollapsed: false,
    colorScheme: 'blue'
  });
  
  // Privacy Settings
  const [privacy, setPrivacy] = useLocalStorage('privacySettings', {
    profileVisibility: 'public',
    showEmail: false,
    showPhone: false,
    activityStatus: true,
    dataSharing: false,
    searchEngineIndexing: true
  });
  
  // API Settings
  const [apiSettings, setApiSettings] = useLocalStorage('apiSettings', {
    apiKey: `sk_live_${Math.random().toString(36).substr(2, 16)}`,
    webhookUrl: 'https://api.somalitech.com/webhook',
    rateLimit: '1000',
    allowedOrigins: ['http://localhost:3000', 'https://app.somalitech.com']
  });
  
  // UI State
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [teamFormData, setTeamFormData] = useState({
    name: '',
    email: '',
    role: '',
    phone: '',
    status: 'active'
  });
  const [formErrors, setFormErrors] = useState({});
  
  // Save active tab to localStorage
  useEffect(() => {
    localStorage.setItem('activeSettingsTab', activeTab);
  }, [activeTab]);

  // Save all settings
  const saveAllSettings = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      showToast('All settings saved successfully!', 'success');
    } catch (error) {
      showToast('Failed to save settings', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Team CRUD Operations
  const validateTeamForm = () => {
    const errors = {};
    if (!teamFormData.name.trim()) errors.name = 'Name is required';
    if (!teamFormData.email.trim()) errors.email = 'Email is required';
    if (!/\S+@\S+\.\S+/.test(teamFormData.email)) errors.email = 'Email is invalid';
    if (!teamFormData.role.trim()) errors.role = 'Role is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleAddMember = () => {
    setEditingMember(null);
    setTeamFormData({
      name: '',
      email: '',
      role: '',
      phone: '',
      status: 'active'
    });
    setFormErrors({});
    setShowTeamModal(true);
  };

  const handleEditMember = (member) => {
    setEditingMember(member);
    setTeamFormData({
      name: member.name,
      email: member.email,
      role: member.role,
      phone: member.phone,
      status: member.status
    });
    setFormErrors({});
    setShowTeamModal(true);
  };

  const handleDeleteMember = (memberId) => {
    if (window.confirm('Are you sure you want to remove this team member?')) {
      setTeamMembers(teamMembers.filter(member => member.id !== memberId));
      showToast('Team member removed successfully', 'success');
    }
  };

  const handleSaveMember = (e) => {
    e.preventDefault();
    if (!validateTeamForm()) return;
    
    if (editingMember) {
      const updatedMembers = teamMembers.map(member =>
        member.id === editingMember.id
          ? { ...member, ...teamFormData }
          : member
      );
      setTeamMembers(updatedMembers);
      showToast('Team member updated successfully', 'success');
    } else {
      const newMember = {
        id: Date.now(),
        ...teamFormData,
        avatar: '👤',
        joinDate: new Date().toISOString().split('T')[0]
      };
      setTeamMembers([...teamMembers, newMember]);
      showToast('Team member added successfully', 'success');
    }
    
    setShowTeamModal(false);
  };

  // Password Change Handler
  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (security.newPassword !== security.confirmPassword) {
      showToast('New passwords do not match!', 'error');
      return;
    }
    if (security.newPassword.length < 6) {
      showToast('Password must be at least 6 characters', 'error');
      return;
    }
    
    setLoading(true);
    setTimeout(() => {
      setSecurity({
        ...security,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setLoading(false);
      showToast('Password updated successfully', 'success');
    }, 1000);
  };

  // Logout Handler
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
  };

  // Delete Account Handler
  const handleDeleteAccount = () => {
    if (window.confirm('WARNING: This action is permanent! Are you sure you want to delete your account?')) {
      showToast('Account deletion request submitted', 'warning');
    }
  };

  // Export Settings
  const exportSettings = () => {
    const settings = {
      profile,
      notifications,
      appearance,
      privacy,
      apiSettings,
      teamMembers,
      exportDate: new Date().toISOString()
    };
    const dataStr = JSON.stringify(settings, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `settings_backup_${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    showToast('Settings exported successfully', 'success');
  };

  // Import Settings
  const importSettings = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const settings = JSON.parse(e.target.result);
        if (settings.profile) setProfile(settings.profile);
        if (settings.notifications) setNotifications(settings.notifications);
        if (settings.appearance) setAppearance(settings.appearance);
        if (settings.privacy) setPrivacy(settings.privacy);
        if (settings.apiSettings) setApiSettings(settings.apiSettings);
        if (settings.teamMembers) setTeamMembers(settings.teamMembers);
        showToast('Settings imported successfully', 'success');
      } catch (error) {
        showToast('Invalid settings file', 'error');
      }
    };
    reader.readAsText(file);
  };

  return (
    <SettingsContext.Provider value={{ showToast }}>
      <div className="space-y-6">
        {toast && <Toast {...toast} />}
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
            <p className="text-gray-500 text-sm mt-1">Manage your account preferences and settings</p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={exportSettings}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition flex items-center gap-2"
            >
              <FiSave size={16} />
              Export
            </button>
            <label className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition flex items-center gap-2 cursor-pointer">
              <FiRefreshCw size={16} />
              Import
              <input type="file" accept=".json" onChange={importSettings} className="hidden" />
            </label>
            <button
              onClick={saveAllSettings}
              disabled={loading}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? <FiRefreshCw className="animate-spin" /> : <FiSave />}
              Save Changes
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-64 space-y-1">
            <TabButton id="profile" icon={FiUser} label="Profile" activeTab={activeTab} setActiveTab={setActiveTab} />
            <TabButton id="team" icon={FiUsers} label="Team Members" activeTab={activeTab} setActiveTab={setActiveTab} badge={teamMembers.length} />
            <TabButton id="security" icon={FiLock} label="Security" activeTab={activeTab} setActiveTab={setActiveTab} />
            <TabButton id="notifications" icon={FiBell} label="Notifications" activeTab={activeTab} setActiveTab={setActiveTab} />
            <TabButton id="appearance" icon={FiMonitor} label="Appearance" activeTab={activeTab} setActiveTab={setActiveTab} />
            <TabButton id="privacy" icon={FiShield} label="Privacy" activeTab={activeTab} setActiveTab={setActiveTab} />
            <TabButton id="api" icon={FiDatabase} label="API & Integrations" activeTab={activeTab} setActiveTab={setActiveTab} />
            
            <div className="pt-6 border-t border-gray-200 mt-6">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition"
              >
                <FiLogOut size={20} />
                <span className="font-medium">Logout</span>
              </button>
              <button
                onClick={handleDeleteAccount}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition mt-2"
              >
                <FiTrash2 size={20} />
                <span className="font-medium">Delete Account</span>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <>
                <SettingSection title="Personal Information" description="Update your personal details and profile information">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2 flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="text-5xl">{profile.avatar}</div>
                      <div>
                        <button className="text-sm text-blue-600 hover:text-blue-700">Change Avatar</button>
                        <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size 2MB</p>
                      </div>
                    </div>
                    <InputField
                      label="Full Name"
                      name="name"
                      value={profile.name}
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      icon={FiUser}
                      required
                    />
                    <InputField
                      label="Email Address"
                      name="email"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({...profile, email: e.target.value})}
                      icon={FiMail}
                      required
                    />
                    <InputField
                      label="Phone Number"
                      name="phone"
                      value={profile.phone}
                      onChange={(e) => setProfile({...profile, phone: e.target.value})}
                      icon={FiPhone}
                    />
                    <InputField
                      label="Company"
                      name="company"
                      value={profile.company}
                      onChange={(e) => setProfile({...profile, company: e.target.value})}
                    />
                    <InputField
                      label="Role"
                      name="role"
                      value={profile.role}
                      onChange={(e) => setProfile({...profile, role: e.target.value})}
                    />
                    <InputField
                      label="Location"
                      name="location"
                      value={profile.location}
                      onChange={(e) => setProfile({...profile, location: e.target.value})}
                    />
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                      <textarea
                        value={profile.bio}
                        onChange={(e) => setProfile({...profile, bio: e.target.value})}
                        rows="3"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <InputField
                      label="Website"
                      name="website"
                      value={profile.website}
                      onChange={(e) => setProfile({...profile, website: e.target.value})}
                      icon={FiGlobe}
                    />
                  </div>
                </SettingSection>

                <SettingSection title="Social Links" description="Connect your social media accounts">
                  <div className="space-y-4">
                    <InputField
                      label="GitHub"
                      value={profile.socialLinks?.github || ''}
                      onChange={(e) => setProfile({
                        ...profile, 
                        socialLinks: { ...profile.socialLinks, github: e.target.value }
                      })}
                      placeholder="https://github.com/username"
                    />
                    <InputField
                      label="LinkedIn"
                      value={profile.socialLinks?.linkedin || ''}
                      onChange={(e) => setProfile({
                        ...profile, 
                        socialLinks: { ...profile.socialLinks, linkedin: e.target.value }
                      })}
                      placeholder="https://linkedin.com/in/username"
                    />
                    <InputField
                      label="Twitter"
                      value={profile.socialLinks?.twitter || ''}
                      onChange={(e) => setProfile({
                        ...profile, 
                        socialLinks: { ...profile.socialLinks, twitter: e.target.value }
                      })}
                      placeholder="https://twitter.com/username"
                    />
                  </div>
                </SettingSection>
              </>
            )}

            {/* Team Members */}
            {activeTab === 'team' && (
              <SettingSection 
                title="Team Members Management" 
                description="Manage your team members (CRUD Operations)"
                actions={
                  <button
                    onClick={handleAddMember}
                    className="bg-blue-600 text-white px-3 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
                  >
                    <FiPlus size={16} />
                    Add Member
                  </button>
                }
              >
                <div className="space-y-3">
                  {teamMembers.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <FiUsers size={48} className="mx-auto mb-3 text-gray-300" />
                      <p>No team members yet</p>
                      <button onClick={handleAddMember} className="text-blue-600 mt-2">Add your first member</button>
                    </div>
                  ) : (
                    teamMembers.map((member) => (
                      <TeamMemberCard
                        key={member.id}
                        member={member}
                        onEdit={handleEditMember}
                        onDelete={handleDeleteMember}
                      />
                    ))
                  )}
                </div>
              </SettingSection>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <>
                <SettingSection title="Change Password">
                  <form onSubmit={handlePasswordChange} className="space-y-4">
                    <InputField
                      label="Current Password"
                      type={showPassword ? "text" : "password"}
                      value={security.currentPassword}
                      onChange={(e) => setSecurity({...security, currentPassword: e.target.value})}
                      required
                    />
                    <InputField
                      label="New Password"
                      type="password"
                      value={security.newPassword}
                      onChange={(e) => setSecurity({...security, newPassword: e.target.value})}
                      required
                    />
                    <InputField
                      label="Confirm New Password"
                      type={showConfirmPassword ? "text" : "password"}
                      value={security.confirmPassword}
                      onChange={(e) => setSecurity({...security, confirmPassword: e.target.value})}
                      required
                    />
                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-sm text-gray-600">
                        <input
                          type="checkbox"
                          checked={showPassword}
                          onChange={() => setShowPassword(!showPassword)}
                        />
                        Show passwords
                      </label>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Update Password
                    </button>
                  </form>
                </SettingSection>

                <SettingSection title="Two-Factor Authentication">
                  <ToggleSwitch
                    label="Enable 2FA"
                    description="Add an extra layer of security to your account"
                    enabled={security.twoFactorEnabled}
                    onChange={(value) => setSecurity({...security, twoFactorEnabled: value})}
                  />
                  {security.twoFactorEnabled && (
                    <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                      <p className="text-sm text-green-800">✓ 2FA is enabled. Your account is more secure.</p>
                    </div>
                  )}
                </SettingSection>

                <SettingSection title="Session Management">
                  <SelectField
                    label="Session Timeout"
                    value={security.sessionTimeout}
                    onChange={(value) => setSecurity({...security, sessionTimeout: value})}
                    options={[
                      { value: '15', label: '15 minutes' },
                      { value: '30', label: '30 minutes' },
                      { value: '60', label: '1 hour' },
                      { value: '120', label: '2 hours' }
                    ]}
                  />
                </SettingSection>

                <SettingSection title="Active Sessions">
                  <div className="space-y-3">
                    {security.devices?.map((device, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-800">{device.name}</p>
                          <p className="text-xs text-gray-500">{device.location}</p>
                          <p className="text-xs text-gray-400">Last active: {device.lastActive}</p>
                        </div>
                        {device.current && (
                          <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full">Current</span>
                        )}
                      </div>
                    ))}
                  </div>
                </SettingSection>
              </>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <SettingSection title="Notification Preferences" description="Choose how you want to be notified">
                <ToggleSwitch
                  label="Email Notifications"
                  description="Receive notifications via email"
                  enabled={notifications.emailNotifications}
                  onChange={(value) => setNotifications({...notifications, emailNotifications: value})}
                />
                <ToggleSwitch
                  label="Push Notifications"
                  description="Receive push notifications in browser"
                  enabled={notifications.pushNotifications}
                  onChange={(value) => setNotifications({...notifications, pushNotifications: value})}
                />
                <ToggleSwitch
                  label="Sound Enabled"
                  description="Play sound for notifications"
                  enabled={notifications.soundEnabled}
                  onChange={(value) => setNotifications({...notifications, soundEnabled: value})}
                />
                <ToggleSwitch
                  label="Desktop Banners"
                  description="Show desktop notifications"
                  enabled={notifications.desktopBanners}
                  onChange={(value) => setNotifications({...notifications, desktopBanners: value})}
                />
                <div className="border-t border-gray-200 my-4"></div>
                <ToggleSwitch
                  label="Project Updates"
                  description="Get updates about project changes"
                  enabled={notifications.projectUpdates}
                  onChange={(value) => setNotifications({...notifications, projectUpdates: value})}
                />
                <ToggleSwitch
                  label="Task Reminders"
                  description="Receive reminders for upcoming tasks"
                  enabled={notifications.taskReminders}
                  onChange={(value) => setNotifications({...notifications, taskReminders: value})}
                />
                <ToggleSwitch
                  label="Team Mentions"
                  description="Get notified when someone mentions you"
                  enabled={notifications.teamMentions}
                  onChange={(value) => setNotifications({...notifications, teamMentions: value})}
                />
                <ToggleSwitch
                  label="Weekly Reports"
                  description="Receive weekly summary reports"
                  enabled={notifications.weeklyReports}
                  onChange={(value) => setNotifications({...notifications, weeklyReports: value})}
                />
                <ToggleSwitch
                  label="Marketing Emails"
                  description="Receive product updates and offers"
                  enabled={notifications.marketingEmails}
                  onChange={(value) => setNotifications({...notifications, marketingEmails: value})}
                />
              </SettingSection>
            )}

            {/* Appearance Settings */}
            {activeTab === 'appearance' && (
              <SettingSection title="Theme Preferences" description="Customize the look and feel">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['light', 'dark', 'system'].map((theme) => (
                      <button
                        key={theme}
                        onClick={() => setAppearance({...appearance, theme})}
                        className={`p-3 border rounded-lg flex items-center justify-center gap-2 capitalize ${
                          appearance.theme === theme ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
                        }`}
                      >
                        {theme === 'light' && <FiSun size={18} />}
                        {theme === 'dark' && <FiMoon size={18} />}
                        {theme === 'system' && <FiMonitor size={18} />}
                        {theme}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4">
                  <SelectField
                    label="Color Scheme"
                    value={appearance.colorScheme}
                    onChange={(value) => setAppearance({...appearance, colorScheme: value})}
                    options={[
                      { value: 'blue', label: 'Blue (Default)' },
                      { value: 'purple', label: 'Purple' },
                      { value: 'green', label: 'Green' },
                      { value: 'orange', label: 'Orange' },
                      { value: 'red', label: 'Red' }
                    ]}
                  />
                </div>

                <div className="mt-4">
                  <SelectField
                    label="Font Size"
                    value={appearance.fontSize}
                    onChange={(value) => setAppearance({...appearance, fontSize: value})}
                    options={[
                      { value: 'small', label: 'Small' },
                      { value: 'medium', label: 'Medium' },
                      { value: 'large', label: 'Large' }
                    ]}
                  />
                </div>

                <div className="mt-4 space-y-3">
                  <ToggleSwitch
                    label="Compact Mode"
                    description="Reduce spacing and padding"
                    enabled={appearance.compactMode}
                    onChange={(value) => setAppearance({...appearance, compactMode: value})}
                  />
                  <ToggleSwitch
                    label="Enable Animations"
                    description="Show smooth transitions and effects"
                    enabled={appearance.animations}
                    onChange={(value) => setAppearance({...appearance, animations: value})}
                  />
                  <ToggleSwitch
                    label="Collapse Sidebar"
                    description="Minimize sidebar by default"
                    enabled={appearance.sidebarCollapsed}
                    onChange={(value) => setAppearance({...appearance, sidebarCollapsed: value})}
                  />
                </div>
              </SettingSection>
            )}

            {/* Privacy Settings */}
            {activeTab === 'privacy' && (
              <SettingSection title="Privacy Controls" description="Manage your privacy preferences">
                <SelectField
                  label="Profile Visibility"
                  value={privacy.profileVisibility}
                  onChange={(value) => setPrivacy({...privacy, profileVisibility: value})}
                  options={[
                    { value: 'public', label: 'Public - Everyone can see' },
                    { value: 'private', label: 'Private - Only me' },
                    { value: 'teams', label: 'Teams - Only team members' }
                  ]}
                />

                <div className="mt-4 space-y-3">
                  <ToggleSwitch
                    label="Show Email Address"
                    description="Display email on your profile"
                    enabled={privacy.showEmail}
                    onChange={(value) => setPrivacy({...privacy, showEmail: value})}
                  />
                  <ToggleSwitch
                    label="Show Phone Number"
                    description="Display phone number on your profile"
                    enabled={privacy.showPhone}
                    onChange={(value) => setPrivacy({...privacy, showPhone: value})}
                  />
                  <ToggleSwitch
                    label="Show Activity Status"
                    description="Let others see when you're active"
                    enabled={privacy.activityStatus}
                    onChange={(value) => setPrivacy({...privacy, activityStatus: value})}
                  />
                  <ToggleSwitch
                    label="Data Sharing"
                    description="Allow sharing anonymized usage data"
                    enabled={privacy.dataSharing}
                    onChange={(value) => setPrivacy({...privacy, dataSharing: value})}
                  />
                  <ToggleSwitch
                    label="Search Engine Indexing"
                    description="Allow search engines to index your profile"
                    enabled={privacy.searchEngineIndexing}
                    onChange={(value) => setPrivacy({...privacy, searchEngineIndexing: value})}
                  />
                </div>
              </SettingSection>
            )}

            {/* API Settings */}
            {activeTab === 'api' && (
              <>
                <SettingSection title="API Configuration" description="Manage your API keys and integrations">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">API Key</label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={apiSettings.apiKey}
                          onChange={(e) => setApiSettings({...apiSettings, apiKey: e.target.value})}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                        />
                        <button 
                          onClick={() => setApiSettings({...apiSettings, apiKey: `sk_live_${Math.random().toString(36).substr(2, 16)}`})}
                          className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                        >
                          <FiRefreshCw size={18} />
                        </button>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">Keep your API key secure. Do not share it publicly.</p>
                    </div>
                    
                    <InputField
                      label="Webhook URL"
                      value={apiSettings.webhookUrl}
                      onChange={(e) => setApiSettings({...apiSettings, webhookUrl: e.target.value})}
                      placeholder="https://your-domain.com/webhook"
                    />
                    
                    <SelectField
                      label="Rate Limit (requests/minute)"
                      value={apiSettings.rateLimit}
                      onChange={(value) => setApiSettings({...apiSettings, rateLimit: value})}
                      options={[
                        { value: '100', label: '100 requests/minute' },
                        { value: '500', label: '500 requests/minute' },
                        { value: '1000', label: '1000 requests/minute' },
                        { value: '5000', label: '5000 requests/minute' }
                      ]}
                    />
                  </div>
                </SettingSection>

                <SettingSection title="Connected Integrations">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center font-bold text-blue-600">G</div>
                        <div>
                          <p className="font-medium text-gray-800">Google Analytics</p>
                          <p className="text-xs text-gray-500">Connected</p>
                        </div>
                      </div>
                      <button className="text-red-600 text-sm hover:underline">Disconnect</button>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center font-bold text-purple-600">S</div>
                        <div>
                          <p className="font-medium text-gray-800">Slack</p>
                          <p className="text-xs text-gray-500">Not connected</p>
                        </div>
                      </div>
                      <button className="text-blue-600 text-sm hover:underline">Connect</button>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center font-bold text-red-600">G</div>
                        <div>
                          <p className="font-medium text-gray-800">GitHub</p>
                          <p className="text-xs text-gray-500">Not connected</p>
                        </div>
                      </div>
                      <button className="text-blue-600 text-sm hover:underline">Connect</button>
                    </div>
                  </div>
                </SettingSection>
              </>
            )}
          </div>
        </div>

        {/* Team Member Modal */}
        <Modal
          isOpen={showTeamModal}
          onClose={() => setShowTeamModal(false)}
          title={editingMember ? 'Edit Team Member' : 'Add Team Member'}
        >
          <form onSubmit={handleSaveMember} className="space-y-4">
            <InputField
              label="Full Name"
              name="name"
              value={teamFormData.name}
              onChange={(e) => setTeamFormData({...teamFormData, name: e.target.value})}
              icon={FiUser}
              required
              error={formErrors.name}
            />
            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={teamFormData.email}
              onChange={(e) => setTeamFormData({...teamFormData, email: e.target.value})}
              icon={FiMail}
              required
              error={formErrors.email}
            />
            <InputField
              label="Phone Number"
              name="phone"
              value={teamFormData.phone}
              onChange={(e) => setTeamFormData({...teamFormData, phone: e.target.value})}
              icon={FiPhone}
            />
            <InputField
              label="Role"
              name="role"
              value={teamFormData.role}
              onChange={(e) => setTeamFormData({...teamFormData, role: e.target.value})}
              required
              error={formErrors.role}
            />
            <SelectField
              label="Status"
              value={teamFormData.status}
              onChange={(value) => setTeamFormData({...teamFormData, status: value})}
              options={[
                { value: 'active', label: 'Active' },
                { value: 'inactive', label: 'Inactive' }
              ]}
            />
            
            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => setShowTeamModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                {editingMember ? 'Update' : 'Add'} Member
              </button>
            </div>
          </form>
        </Modal>
      </div>
    </SettingsContext.Provider>
  );
};

// Add these CSS animations to your global CSS file
const styles = `
@keyframes slide-in {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes scale-in {
  from {
    transform: scale(0.95);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-slide-in {
  animation: slide-in 0.3s ease-out;
}

.animate-fade-in {
  animation: fade-in 0.2s ease-out;
}

.animate-scale-in {
  animation: scale-in 0.2s ease-out;
}
`;

// Add styles to document if not already present
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}

export default Settings;