import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from './Navbar';
import Card from './Card';
import Button from './Button';

const ManageAssignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('assignments');
    if (stored) {
      setAssignments(JSON.parse(stored));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newAssignment = {
      id: Date.now(),
      title,
      description,
      deadline,
      createdAt: new Date().toISOString(),
    };
    const updated = [...assignments, newAssignment];
    setAssignments(updated);
    localStorage.setItem('assignments', JSON.stringify(updated));
    setTitle('');
    setDescription('');
    setDeadline('');
    toast.success('Assignment created!');
  };

  const deleteAssignment = (id) => {
    const updated = assignments.filter(a => a.id !== id);
    setAssignments(updated);
    localStorage.setItem('assignments', JSON.stringify(updated));
    toast.success('Assignment deleted!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 transition duration-200">
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Academix</span> - Manage Assignments
          </h1>
          <p className="text-gray-600">Create and manage your course assignments</p>
        </div>

        <Card className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            <i className="fas fa-plus-circle mr-2 text-blue-600"></i>
            Create New Assignment
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <i className="fas fa-heading mr-2 text-gray-400"></i>
                Assignment Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                placeholder="Enter assignment title"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <i className="fas fa-align-left mr-2 text-gray-400"></i>
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                rows="4"
                placeholder="Describe the assignment requirements"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <i className="fas fa-calendar-alt mr-2 text-gray-400"></i>
                Deadline
              </label>
              <input
                type="datetime-local"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                required
              />
            </div>
            <Button type="submit" size="lg">
              <i className="fas fa-plus mr-2"></i>
              Create Assignment
            </Button>
          </form>
        </Card>

        <Card>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            <i className="fas fa-list mr-2 text-green-600"></i>
            Existing Assignments ({assignments.length})
          </h2>
          {assignments.length === 0 ? (
            <div className="text-center py-12">
              <i className="fas fa-clipboard-list text-6xl text-gray-300 mb-4"></i>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No assignments yet</h3>
              <p className="text-gray-600">Create your first assignment using the form above.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {assignments.map(a => (
                <div key={a.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition duration-200">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{a.title}</h3>
                      <p className="text-gray-600 mb-3">{a.description}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <i className="fas fa-calendar-alt mr-2"></i>
                        Deadline: {new Date(a.deadline).toLocaleString()}
                      </div>
                    </div>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => deleteAssignment(a.id)}
                    >
                      <i className="fas fa-trash mr-2"></i>
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ManageAssignments;