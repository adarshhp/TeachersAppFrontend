import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Teachers.css';

const Teachers = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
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
        <div className="welcome-card">
          <h1>👋 Welcome to Teachers Module</h1>
          <p>You have successfully logged in!</p>
          <div className="user-info">
            <h3>Your Information:</h3>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
          </div>
          <div className="info-box">
            <p>This is a placeholder for the Teachers Module. You can add teacher management features here such as:</p>
            <ul>
              <li>View all teachers</li>
              <li>Add new teachers</li>
              <li>Edit teacher information</li>
              <li>Delete teachers</li>
              <li>Assign subjects to teachers</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Teachers;
