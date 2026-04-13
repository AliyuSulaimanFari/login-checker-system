import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, admins: 0, staff: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (!storedUser) {
      navigate('/');
      return;
    }
    setUser(storedUser);

    if (storedUser.role === 'admin') {
      const version = localStorage.getItem('version') || 'vulnerable';
      const baseURL = version === 'vulnerable' ? 'http://localhost:3001' : 'http://localhost:3002';

      fetch(`${baseURL}/users`)
        .then(res => res.json())
        .then(data => {
          setUsers(data);
          setStats({
            totalUsers: data.length,
            admins: data.filter(u => u.role === 'admin').length,
            staff: data.filter(u => u.role === 'staff').length
          });
        })
        .catch(err => console.error('Error fetching users:', err));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/');
  };

  if (!user) return (
    <div className="loading-container">
      <div className="loading-spinner"></div>
      <p>Loading dashboard...</p>
    </div>
  );

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="dashboard-title">
              <span className="dashboard-icon">📊</span>
              Dashboard
            </h1>
            <div className="user-info">
              <span className="user-role">{user.role}</span>
              <span className="user-name">{user.username}</span>
            </div>
          </div>
          <div className="header-right">
            <div className="version-indicator">
              <span className="version-badge">
                {localStorage.getItem('version') === 'secure' ? '🔐 Secure' : '⚠️ Vulnerable'}
              </span>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              <span className="logout-icon">🚪</span>
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        {user.role === 'admin' ? (
          <AdminDashboard users={users} stats={stats} />
        ) : (
          <StaffDashboard user={user} />
        )}
      </main>
    </div>
  );
}

function AdminDashboard({ users, stats }) {
  return (
    <div className="admin-dashboard">
      {/* Stats Cards */}
      <section className="stats-section">
        <h2 className="section-title">System Overview</h2>
        <div className="stats-grid">
          <div className="stat-card total">
            <div className="stat-icon">👥</div>
            <div className="stat-content">
              <h3>{stats.totalUsers}</h3>
              <p>Total Users</p>
            </div>
          </div>
          <div className="stat-card admin">
            <div className="stat-icon">👑</div>
            <div className="stat-content">
              <h3>{stats.admins}</h3>
              <p>Administrators</p>
            </div>
          </div>
          <div className="stat-card staff">
            <div className="stat-icon">👤</div>
            <div className="stat-content">
              <h3>{stats.staff}</h3>
              <p>Staff Members</p>
            </div>
          </div>
        </div>
      </section>

      {/* Users Management */}
      <section className="users-section">
        <h2 className="section-title">User Management</h2>
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.username}</td>
                  <td>
                    <span className={`role-badge ${user.role}`}>
                      {user.role}
                    </span>
                  </td>
                  <td>
                    <span className="status-badge active">Active</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Security Info */}
      <section className="security-section">
        <div className="security-cards">
          <div className="security-card">
            <div className="security-icon">🔍</div>
            <h3>Monitor Activity</h3>
            <p>View login attempts and security events</p>
            <button className="security-btn">View Logs</button>
          </div>
          <div className="security-card">
            <div className="security-icon">🛡️</div>
            <h3>Security Settings</h3>
            <p>Configure IDS and security policies</p>
            <button className="security-btn">Configure</button>
          </div>
        </div>
      </section>
    </div>
  );
}

function StaffDashboard({ user }) {
  return (
    <div className="staff-dashboard">
      {/* Welcome Section */}
      <section className="welcome-section">
        <div className="welcome-card">
          <div className="welcome-icon">👋</div>
          <h2>Welcome back, {user.username}!</h2>
          <p>You are logged in as a staff member</p>
        </div>
      </section>

      {/* Profile Section */}
      <section className="profile-section">
        <h2 className="section-title">Your Profile</h2>
        <div className="profile-card">
          <div className="profile-avatar">
            <span className="avatar-icon">👤</span>
          </div>
          <div className="profile-details">
            <h3>{user.username}</h3>
            <p className="profile-role">Staff Member</p>
            <div className="profile-stats">
              <div className="stat">
                <span className="stat-label">Account Status</span>
                <span className="stat-value active">Active</span>
              </div>
              <div className="stat">
                <span className="stat-label">Last Login</span>
                <span className="stat-value">Today</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="actions-section">
        <h2 className="section-title">Quick Actions</h2>
        <div className="action-cards">
          <div className="action-card">
            <div className="action-icon">🔄</div>
            <h3>Change Password</h3>
            <p>Update your account password</p>
            <button className="action-btn">Change</button>
          </div>
          <div className="action-card">
            <div className="action-icon">📋</div>
            <h3>View Activity</h3>
            <p>Check your recent activities</p>
            <button className="action-btn">View</button>
          </div>
          <div className="action-card">
            <div className="action-icon">⚙️</div>
            <h3>Settings</h3>
            <p>Manage your preferences</p>
            <button className="action-btn">Open</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;