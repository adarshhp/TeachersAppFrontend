import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { teacherAPI } from '../services/api';
import './Teachers.css';

const Teachers = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    qualification: '',
    joiningDate: '',
    isActive: true
  });

  useEffect(() => {
    fetchTeachers();
  }, []);

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      const data = await teacherAPI.getAll();
      setTeachers(data);
      setError('');
    } catch (err) {
      setError('Failed to load teachers. Please try again.');
      console.error('Error fetching teachers:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      qualification: '',
      joiningDate: '',
      isActive: true
    });
    setEditingTeacher(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTeacher) {
        await teacherAPI.update(editingTeacher.id, formData);
      } else {
        await teacherAPI.create(formData);
      }
      await fetchTeachers();
      resetForm();
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save teacher. Please try again.');
      console.error('Error saving teacher:', err);
    }
  };

  const handleEdit = (teacher) => {
    setEditingTeacher(teacher);
    setFormData({
      name: teacher.name,
      email: teacher.email,
      phone: teacher.phone || '',
      subject: teacher.subject,
      qualification: teacher.qualification || '',
      joiningDate: teacher.joiningDate.split('T')[0],
      isActive: teacher.isActive
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      try {
        await teacherAPI.delete(id);
        await fetchTeachers();
        setError('');
      } catch (err) {
        setError('Failed to delete teacher. Please try again.');
        console.error('Error deleting teacher:', err);
      }
    }
  };

  return (
    <div className="teachers-container">
      <nav className="teachers-navbar">
        <div className="navbar-content">
          <h2>Teachers Module</h2>
          <div className="navbar-right">
            <span className="user-name">Welcome, {user?.name}!</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="teachers-content">
        {error && <div className="error-message">{error}</div>}
        
        <div className="teachers-header">
          <h1>Teachers Management</h1>
          <button 
            onClick={() => setShowForm(!showForm)} 
            className="add-button"
          >
            {showForm ? 'Cancel' : '+ Add Teacher'}
          </button>
        </div>

        {showForm && (
          <div className="teacher-form-card">
            <h2>{editingTeacher ? 'Edit Teacher' : 'Add New Teacher'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    maxLength="100"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    maxLength="100"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    maxLength="20"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    maxLength="100"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="qualification">Qualification</label>
                  <input
                    type="text"
                    id="qualification"
                    name="qualification"
                    value={formData.qualification}
                    onChange={handleInputChange}
                    maxLength="200"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="joiningDate">Joining Date *</label>
                  <input
                    type="date"
                    id="joiningDate"
                    name="joiningDate"
                    value={formData.joiningDate}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="isActive"
                    checked={formData.isActive}
                    onChange={handleInputChange}
                  />
                  <span>Active</span>
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="submit-button">
                  {editingTeacher ? 'Update Teacher' : 'Create Teacher'}
                </button>
                <button type="button" onClick={resetForm} className="cancel-button">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="loading">Loading teachers...</div>
        ) : (
          <div className="teachers-grid">
            {teachers.length === 0 ? (
              <div className="no-teachers">
                <p>No teachers found. Click "Add Teacher" to create one.</p>
              </div>
            ) : (
              teachers.map((teacher) => (
                <div key={teacher.id} className={`teacher-card ${!teacher.isActive ? 'inactive' : ''}`}>
                  <div className="teacher-card-header">
                    <h3>{teacher.name}</h3>
                    <span className={`status-badge ${teacher.isActive ? 'active' : 'inactive'}`}>
                      {teacher.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <div className="teacher-card-body">
                    <p><strong>Email:</strong> {teacher.email}</p>
                    {teacher.phone && <p><strong>Phone:</strong> {teacher.phone}</p>}
                    <p><strong>Subject:</strong> {teacher.subject}</p>
                    {teacher.qualification && <p><strong>Qualification:</strong> {teacher.qualification}</p>}
                    <p><strong>Joining Date:</strong> {new Date(teacher.joiningDate).toLocaleDateString()}</p>
                  </div>
                  <div className="teacher-card-actions">
                    <button onClick={() => handleEdit(teacher)} className="edit-button">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(teacher.id)} className="delete-button">
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Teachers;
