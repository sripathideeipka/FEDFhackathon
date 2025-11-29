import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('user');
    toast.success('Logged out successfully!');
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="text-white text-2xl font-bold hover:text-blue-200 transition duration-300 flex items-center">
              <i className="fas fa-graduation-cap mr-3 text-yellow-300"></i>
              <span className="bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent">
                Academix
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {user && (
              <span className="text-white">
                Welcome, {user.name || user.email}
              </span>
            )}
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-300 transform hover:scale-105"
            >
              <i className="fas fa-sign-out-alt mr-2"></i>
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;