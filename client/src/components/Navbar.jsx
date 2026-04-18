import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiOutlineSparkles, HiOutlineDocumentSearch, HiOutlineChartBar, HiOutlineLogout } from 'react-icons/hi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/dashboard" className="navbar-brand">
          <div className="navbar-brand-icon">
            <HiOutlineSparkles />
          </div>
          CareerAI
        </Link>

        <div className="navbar-links">
          <Link
            to="/dashboard"
            className={`navbar-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
          >
            <HiOutlineChartBar />
            <span>Dashboard</span>
          </Link>
          <Link
            to="/analyze"
            className={`navbar-link ${location.pathname === '/analyze' ? 'active' : ''}`}
          >
            <HiOutlineDocumentSearch />
            <span>Analyze</span>
          </Link>
          <button
            onClick={handleLogout}
            className="navbar-link"
            style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
          >
            <HiOutlineLogout />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
