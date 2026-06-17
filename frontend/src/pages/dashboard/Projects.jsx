import React, { useState, useEffect } from 'react';
import { 
  FiPlus, FiSearch, FiFilter, FiMoreVertical, FiEdit2, 
  FiTrash2, FiCopy, FiStar, FiUsers, FiCalendar, 
  FiCheckCircle, FiClock, FiAlertCircle, FiX,
  FiChevronLeft, FiChevronRight, FiFolder
} from 'react-icons/fi';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'active',
    priority: 'medium',
    deadline: '',
    team: [],
    budget: ''
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(6);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  // Sample team members
  const availableTeamMembers = [
    { id: 1, name: 'John Doe', role: 'Developer', avatar: '👨' },
    { id: 2, name: 'Sarah Smith', role: 'Designer', avatar: '👩' },
    { id: 3, name: 'Mike Johnson', role: 'Manager', avatar: '👨' },
    { id: 4, name: 'Emily Brown', role: 'Tester', avatar: '👩' },
    { id: 5, name: 'David Wilson', role: 'Developer', avatar: '👨' }
  ];

  // Sample initial projects
  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = () => {
    // Simulate API call
    setTimeout(() => {
      const sampleProjects = [
        {
          id: 1,
          name: 'E-commerce Website',
          description: 'Build a fully functional e-commerce platform with React and Node.js',
          status: 'active',
          priority: 'high',
          deadline: '2024-12-15',
          team: [1, 2, 3],
          budget: 25000,
          progress: 75,
          createdAt: '2024-01-10',
          tasks: { total: 45, completed: 34 }
        },
        {
          id: 2,
          name: 'Mobile App Development',
          description: 'Cross-platform mobile app for fitness tracking',
          status: 'in-progress',
          priority: 'high',
          deadline: '2024-12-30',
          team: [1, 4, 5],
          budget: 35000,
          progress: 45,
          createdAt: '2024-02-15',
          tasks: { total: 32, completed: 14 }
        },
        {
          id: 3,
          name: 'Dashboard Analytics',
          description: 'Real-time analytics dashboard with charts and reports',
          status: 'active',
          priority: 'medium',
          deadline: '2024-11-20',
          team: [2, 3, 5],
          budget: 18000,
          progress: 90,
          createdAt: '2024-01-20',
          tasks: { total: 28, completed: 25 }
        },
        {
          id: 4,
          name: 'API Integration',
          description: 'Integrate third-party APIs and create unified data layer',
          status: 'completed',
          priority: 'low',
          deadline: '2024-10-01',
          team: [1, 3],
          budget: 12000,
          progress: 100,
          createdAt: '2024-08-01',
          tasks: { total: 20, completed: 20 }
        },
        {
          id: 5,
          name: 'Cloud Migration',
          description: 'Migrate on-premise infrastructure to AWS cloud',
          status: 'on-hold',
          priority: 'high',
          deadline: '2025-01-15',
          team: [3, 4, 5],
          budget: 45000,
          progress: 30,
          createdAt: '2024-03-01',
          tasks: { total: 52, completed: 16 }
        },
        {
          id: 6,
          name: 'UI/UX Redesign',
          description: 'Complete redesign of user interface for better experience',
          status: 'active',
          priority: 'medium',
          deadline: '2024-12-10',
          team: [2, 4],
          budget: 15000,
          progress: 60,
          createdAt: '2024-09-01',
          tasks: { total: 35, completed: 21 }
        }
      ];
      setProjects(sampleProjects);
      setLoading(false);
    }, 500);
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800',
      'in-progress': 'bg-blue-100 text-blue-800',
      completed: 'bg-gray-100 text-gray-800',
      'on-hold': 'bg-yellow-100 text-yellow-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'text-red-600 bg-red-50',
      medium: 'text-yellow-600 bg-yellow-50',
      low: 'text-green-600 bg-green-50'
    };
    return colors[priority] || 'text-gray-600 bg-gray-50';
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'active': return <FiCheckCircle className="text-green-500" size={16} />;
      case 'in-progress': return <FiClock className="text-blue-500" size={16} />;
      case 'completed': return <FiCheckCircle className="text-gray-500" size={16} />;
      case 'on-hold': return <FiAlertCircle className="text-yellow-500" size={16} />;
      default: return null;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleTeamChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => parseInt(option.value));
    setFormData({ ...formData, team: selectedOptions });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingProject) {
      // Update existing project
      const updatedProjects = projects.map(project => 
        project.id === editingProject.id 
          ? { ...project, ...formData, id: project.id }
          : project
      );
      setProjects(updatedProjects);
    } else {
      // Create new project
      const newProject = {
        id: projects.length + 1,
        ...formData,
        progress: 0,
        createdAt: new Date().toISOString().split('T')[0],
        tasks: { total: 0, completed: 0 }
      };
      setProjects([...projects, newProject]);
    }
    
    resetForm();
  };

  const handleEdit = (project) => {
    setEditingProject(project);
    setFormData({
      name: project.name,
      description: project.description,
      status: project.status,
      priority: project.priority,
      deadline: project.deadline,
      team: project.team,
      budget: project.budget
    });
    setShowModal(true);
  };

  const handleDelete = () => {
    setProjects(projects.filter(project => project.id !== selectedProject.id));
    setShowDeleteConfirm(false);
    setSelectedProject(null);
  };

  const handleView = (project) => {
    setSelectedProject(project);
    setShowViewModal(true);
  };

  const resetForm = () => {
    setShowModal(false);
    setEditingProject(null);
    setFormData({
      name: '',
      description: '',
      status: 'active',
      priority: 'medium',
      deadline: '',
      team: [],
      budget: ''
    });
  };

  const duplicateProject = (project) => {
    const newProject = {
      ...project,
      id: projects.length + 1,
      name: `${project.name} (Copy)`,
      createdAt: new Date().toISOString().split('T')[0],
      progress: 0,
      tasks: { total: 0, completed: 0 }
    };
    setProjects([...projects, newProject]);
  };

  // Filter and search projects
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || project.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentProjects = filteredProjects.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);

  // Statistics
  const stats = {
    total: projects.length,
    active: projects.filter(p => p.status === 'active').length,
    completed: projects.filter(p => p.status === 'completed').length,
    inProgress: projects.filter(p => p.status === 'in-progress').length
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading projects...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">My Projects</h1>
          <p className="text-gray-500 text-sm mt-1">Manage and track all your projects in one place</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition shadow-sm"
        >
          <FiPlus size={18} />
          New Project
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Total Projects</p>
              <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <FiFolder className="text-blue-600" size={20} />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Active Projects</p>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <FiCheckCircle className="text-green-600" size={20} />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">In Progress</p>
              <p className="text-2xl font-bold text-blue-600">{stats.inProgress}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <FiClock className="text-blue-600" size={20} />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">Completed</p>
              <p className="text-2xl font-bold text-gray-600">{stats.completed}</p>
            </div>
            <div className="bg-gray-100 p-3 rounded-full">
              <FiCheckCircle className="text-gray-600" size={20} />
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="on-hold">On Hold</option>
          </select>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <FiFilter size={16} />
            Filter
          </button>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentProjects.map((project) => (
          <div key={project.id} className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    {getStatusIcon(project.status)}
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(project.status)}`}>
                      {project.status.replace('-', ' ')}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 hover:text-blue-600 cursor-pointer" onClick={() => handleView(project)}>
                    {project.name}
                  </h3>
                </div>
                <div className="relative group">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                    <FiMoreVertical size={18} className="text-gray-500" />
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                    <button
                      onClick={() => handleEdit(project)}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                      <FiEdit2 size={14} /> Edit
                    </button>
                    <button
                      onClick={() => duplicateProject(project)}
                      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center gap-2"
                    >
                      <FiCopy size={14} /> Duplicate
                    </button>
                    <button
                      onClick={() => {
                        setSelectedProject(project);
                        setShowDeleteConfirm(true);
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <FiTrash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>
              
              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Progress</span>
                  <span>{project.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
              </div>
              
              {/* Project Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-500">
                    <FiCalendar size={14} />
                    <span>Deadline:</span>
                  </div>
                  <span className="text-gray-700 font-medium">{new Date(project.deadline).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-500">
                    <FiUsers size={14} />
                    <span>Team:</span>
                  </div>
                  <div className="flex -space-x-2">
                    {project.team.slice(0, 3).map((memberId) => {
                      const member = availableTeamMembers.find(m => m.id === memberId);
                      return member ? (
                        <div key={memberId} className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs border-2 border-white">
                          {member.avatar}
                        </div>
                      ) : null;
                    })}
                    {project.team.length > 3 && (
                      <div className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-xs border-2 border-white">
                        +{project.team.length - 3}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-500">
                    <span>💰</span>
                    <span>Budget:</span>
                  </div>
                  <span className="text-gray-700 font-medium">${project.budget.toLocaleString()}</span>
                </div>
              </div>
              
              {/* Priority Badge */}
              <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium ${getPriorityColor(project.priority)}`}>
                <span className="capitalize">{project.priority}</span> priority
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2">
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiChevronLeft size={18} />
          </button>
          <span className="px-4 py-2 text-sm">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiChevronRight size={18} />
          </button>
        </div>
      )}

      {/* Add/Edit Project Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                  {editingProject ? 'Edit Project' : 'Create New Project'}
                </h2>
                <button onClick={resetForm} className="p-2 hover:bg-gray-100 rounded-lg">
                  <FiX size={20} />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Project Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="active">Active</option>
                      <option value="in-progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="on-hold">On Hold</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="high">High</option>
                      <option value="medium">Medium</option>
                      <option value="low">Low</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Deadline</label>
                    <input
                      type="date"
                      name="deadline"
                      value={formData.deadline}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Budget ($)</label>
                    <input
                      type="number"
                      name="budget"
                      value={formData.budget}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Team Members</label>
                  <select
                    multiple
                    value={formData.team}
                    onChange={handleTeamChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    size="4"
                  >
                    {availableTeamMembers.map(member => (
                      <option key={member.id} value={member.id}>
                        {member.avatar} {member.name} - {member.role}
                      </option>
                    ))}
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple</p>
                </div>
                
                <div className="flex justify-end gap-3 pt-4">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    {editingProject ? 'Update' : 'Create'} Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* View Project Modal */}
      {showViewModal && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{selectedProject.name}</h2>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(selectedProject.status)}`}>
                      {selectedProject.status}
                    </span>
                    <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(selectedProject.priority)}`}>
                      {selectedProject.priority} priority
                    </span>
                  </div>
                </div>
                <button onClick={() => setShowViewModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <FiX size={20} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-1">Description</h3>
                  <p className="text-gray-600">{selectedProject.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">Deadline</h3>
                    <p className="text-gray-600">{new Date(selectedProject.deadline).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">Budget</h3>
                    <p className="text-gray-600">${selectedProject.budget.toLocaleString()}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">Created</h3>
                    <p className="text-gray-600">{new Date(selectedProject.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-1">Progress</h3>
                    <p className="text-gray-600">{selectedProject.progress}% Complete</p>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Team Members</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.team.map(memberId => {
                      const member = availableTeamMembers.find(m => m.id === memberId);
                      return member ? (
                        <div key={memberId} className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg">
                          <span>{member.avatar}</span>
                          <span className="text-sm">{member.name}</span>
                          <span className="text-xs text-gray-500">({member.role})</span>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-700 mb-2">Tasks Summary</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span>Completed: {selectedProject.tasks.completed}</span>
                      <span>Total: {selectedProject.tasks.total}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full"
                        style={{ width: `${(selectedProject.tasks.completed / selectedProject.tasks.total) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-md w-full p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Delete Project</h2>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete "{selectedProject.name}"? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;