import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Card from './Card';
import Button from './Button';

const Assignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedAssignmentId, setSelectedAssignmentId] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('assignments');
    if (stored) {
      setAssignments(JSON.parse(stored));
    }

    // Check for assignmentId in URL
    const urlParams = new URLSearchParams(window.location.search);
    const assignmentId = urlParams.get('assignmentId');
    if (assignmentId) {
      setSelectedAssignmentId(assignmentId);
    }
  }, []);

  const getTimeRemaining = (deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diff = deadlineDate - now;

    if (diff <= 0) return { text: 'Overdue', color: 'text-red-600', urgent: true };

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) return { text: `${days}d ${hours}h left`, color: 'text-green-600', urgent: false };
    return { text: `${hours}h left`, color: 'text-yellow-600', urgent: hours < 24 };
  };

  const filteredAssignments = assignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.description.toLowerCase().includes(searchTerm.toLowerCase());

    const deadlineInfo = getTimeRemaining(assignment.deadline);
    const matchesFilter = filterStatus === 'all' ||
                         (filterStatus === 'urgent' && deadlineInfo.urgent) ||
                         (filterStatus === 'overdue' && deadlineInfo.text === 'Overdue') ||
                         (filterStatus === 'upcoming' && !deadlineInfo.urgent && deadlineInfo.text !== 'Overdue');

    return matchesSearch && matchesFilter;
  });

  const selectedAssignment = assignments.find(a => a.id == selectedAssignmentId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 transition duration-200">
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Dashboard
          </Link>
          {selectedAssignmentId && (
            <button
              onClick={() => {
                setSelectedAssignmentId(null);
                window.history.replaceState(null, null, window.location.pathname);
              }}
              className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 transition duration-200 ml-4"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              Back to All Assignments
            </button>
          )}
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Academix</span> - Assignments
          </h1>
          <p className="text-gray-600">
            {selectedAssignmentId ? 'Assignment Details' : 'View and submit your assignments'}
          </p>
        </div>

        {selectedAssignment ? (
          <Card className="max-w-4xl">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedAssignment.title}</h2>
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <i className="fas fa-calendar-alt mr-2"></i>
                Deadline: {new Date(selectedAssignment.deadline).toLocaleString()}
                <span className={`ml-4 px-3 py-1 rounded-full text-xs font-medium ${getTimeRemaining(selectedAssignment.deadline).color} bg-opacity-10`}>
                  {getTimeRemaining(selectedAssignment.deadline).text}
                </span>
              </div>
            </div>
            <div className="prose max-w-none mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Assignment Description</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{selectedAssignment.description}</p>
            </div>
            <div className="border-t pt-6">
              <Link to={`/submissions?assignmentId=${selectedAssignment.id}`}>
                <Button size="lg">
                  <i className="fas fa-paper-plane mr-2"></i>
                  Submit Assignment
                </Button>
              </Link>
            </div>
          </Card>
        ) : (
          <>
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
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Assignments</option>
                  <option value="urgent">Urgent (Due Soon)</option>
                  <option value="overdue">Overdue</option>
                  <option value="upcoming">Upcoming</option>
                </select>
              </div>
            </div>

            {filteredAssignments.length === 0 ? (
              <Card className="text-center py-12">
                <i className="fas fa-clipboard-list text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No assignments found</h3>
                <p className="text-gray-600">
                  {assignments.length === 0 ? 'No assignments have been created yet.' : 'Try adjusting your search or filter criteria.'}
                </p>
              </Card>
            ) : (
              <div className="grid gap-6">
                {filteredAssignments.map(a => {
                  const deadlineInfo = getTimeRemaining(a.deadline);
                  return (
                    <Card key={a.id} className="hover:shadow-lg transition-shadow duration-300">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex-1 mb-4 lg:mb-0">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-xl font-bold text-gray-900">{a.title}</h3>
                            <span className={`text-sm font-medium px-3 py-1 rounded-full ${deadlineInfo.color} bg-opacity-10`}>
                              {deadlineInfo.text}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-3">{a.description}</p>
                          <div className="flex items-center text-sm text-gray-500">
                            <i className="fas fa-calendar-alt mr-2"></i>
                            Deadline: {new Date(a.deadline).toLocaleString()}
                          </div>
                        </div>
                        <div className="lg:ml-6 flex gap-3">
                          <button
                            onClick={() => {
                              setSelectedAssignmentId(a.id);
                              window.history.pushState(null, null, `?assignmentId=${a.id}`);
                            }}
                            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition duration-200"
                          >
                            <i className="fas fa-eye mr-2"></i>
                            View Details
                          </button>
                          <Link to={`/submissions?assignmentId=${a.id}`}>
                            <Button>
                              <i className="fas fa-paper-plane mr-2"></i>
                              Submit Assignment
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Assignments;