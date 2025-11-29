import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from './Navbar';
import Card from './Card';
import Button from './Button';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [grades, setGrades] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/');
    }

    const storedAssignments = localStorage.getItem('assignments');
    if (storedAssignments) {
      setAssignments(JSON.parse(storedAssignments));
    }

    const storedSubmissions = localStorage.getItem('submissions');
    if (storedSubmissions) {
      setSubmissions(JSON.parse(storedSubmissions));
    }

    const storedGrades = localStorage.getItem('grades');
    if (storedGrades) {
      setGrades(JSON.parse(storedGrades));
    }
  }, [navigate]);

  const filteredAssignments = assignments.filter(assignment =>
    assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    assignment.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTimeRemaining = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diff = deadlineDate - now;

    if (diff <= 0) return 'Overdue';

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return `${days}d ${hours}h left`;
    return `${hours}h left`;
  };

  if (!user) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome to <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Academix</span>, {user.name || user.email}!
          </h1>
          <p className="text-gray-600">
            {user.role === 'teacher' ? 'Manage your assignments and grade submissions' : 'View and submit your assignments'}
          </p>
        </div>

        {user.role === 'teacher' && (
          <div className="mb-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search assignments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <Link to="/manage-assignments">
                <Button variant="primary">
                  <i className="fas fa-plus mr-2"></i>
                  New Assignment
                </Button>
              </Link>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {user.role === 'teacher' ? (
            <>
              <Link to="/manage-assignments">
                <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                  <div className="flex items-center mb-4">
                    <i className="fas fa-tasks text-3xl mr-3"></i>
                    <h3 className="text-xl font-bold">Manage Assignments</h3>
                  </div>
                  <p className="opacity-90">Create and manage assignments</p>
                  <div className="mt-4 text-sm opacity-75">
                    {filteredAssignments.length} active assignments
                  </div>
                </Card>
              </Link>
              <Link to="/grade-submissions">
                <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                  <div className="flex items-center mb-4">
                    <i className="fas fa-check-circle text-3xl mr-3"></i>
                    <h3 className="text-xl font-bold">Grade Submissions</h3>
                  </div>
                  <p className="opacity-90">Review and grade student submissions</p>
                  <div className="mt-4 text-sm opacity-75">
                    Pending reviews available
                  </div>
                </Card>
              </Link>
              <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
                <div className="flex items-center mb-4">
                  <i className="fas fa-chart-bar text-3xl mr-3"></i>
                  <h3 className="text-xl font-bold">Analytics</h3>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Total Assignments:</span>
                    <span className="font-bold">{assignments.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Submissions:</span>
                    <span className="font-bold">{submissions.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Graded:</span>
                    <span className="font-bold">{Object.keys(grades).length}</span>
                  </div>
                </div>
              </Card>
            </>
          ) : (
            <>
              <Link to="/assignments">
                <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
                  <div className="flex items-center mb-4">
                    <i className="fas fa-book text-3xl mr-3"></i>
                    <h3 className="text-xl font-bold">View Assignments</h3>
                  </div>
                  <p className="opacity-90">Check your assignments</p>
                  <div className="mt-4 text-sm opacity-75">
                    {assignments.length} assignments available
                  </div>
                </Card>
              </Link>
              <Link to="/submissions">
                <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
                  <div className="flex items-center mb-4">
                    <i className="fas fa-paper-plane text-3xl mr-3"></i>
                    <h3 className="text-xl font-bold">My Submissions</h3>
                  </div>
                  <p className="opacity-90">View your submitted assignments</p>
                  <div className="mt-4 text-sm opacity-75">
                    Track your progress
                  </div>
                </Card>
              </Link>
              <Link to="/assignments">
                <Card className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white hover:shadow-lg transition-shadow duration-300">
                  <div className="flex items-center mb-4">
                    <i className="fas fa-clock text-3xl mr-3"></i>
                    <h3 className="text-xl font-bold">Upcoming Deadlines</h3>
                  </div>
                  <p className="opacity-90">Stay on top of your deadlines</p>
                  <div className="mt-4 text-sm opacity-75">
                    {assignments.filter(a => new Date(a.deadline) > new Date()).length} assignments due
                  </div>
                  <div className="mt-2 text-xs opacity-90">
                    Click to view all assignments
                  </div>
                </Card>
              </Link>
            </>
          )}
        </div>

        {user.role === 'student' && assignments.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Assignments</h2>
            <div className="grid gap-4">
              {assignments.slice(0, 3).map(assignment => (
                <Card key={assignment.id} className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{assignment.title}</h3>
                    <p className="text-gray-600">{assignment.description}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${new Date(assignment.deadline) < new Date() ? 'text-red-600' : 'text-green-600'}`}>
                      {getTimeRemaining(assignment.deadline)}
                    </div>
                    <Link to={`/assignments?assignmentId=${assignment.id}`}>
                      <Button size="sm" variant="outline" className="mt-2">
                        View Details
                      </Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;