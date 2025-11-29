import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from './Navbar';
import Card from './Card';
import Button from './Button';

const Submissions = () => {
  const [assignments, setAssignments] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [searchParams] = useSearchParams();
  const assignmentId = searchParams.get('assignmentId');
  const [file, setFile] = useState(null);

  useEffect(() => {
    const storedAssignments = localStorage.getItem('assignments');
    if (storedAssignments) {
      setAssignments(JSON.parse(storedAssignments));
    }
    const storedSubmissions = localStorage.getItem('submissions');
    if (storedSubmissions) {
      setSubmissions(JSON.parse(storedSubmissions));
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) {
      toast.error('Please select a file');
      return;
    }
    const user = JSON.parse(localStorage.getItem('user'));
    const reader = new FileReader();
    reader.onload = () => {
      const fileData = reader.result;
      const newSubmission = {
        id: Date.now(),
        assignmentId: parseInt(assignmentId),
        studentEmail: user.email,
        fileName: file.name,
        fileData: fileData,
        submittedAt: new Date().toISOString(),
      };
      const updated = [...submissions, newSubmission];
      setSubmissions(updated);
      localStorage.setItem('submissions', JSON.stringify(updated));
      setFile(null);
      toast.success('Assignment submitted!');
    };
    reader.readAsDataURL(file);
  };

  const assignment = assignments.find(a => a.id == assignmentId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 transition duration-200">
            <i className="fas fa-arrow-left mr-2"></i>
            Back to Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Academix</span> - Submissions
          </h1>
          <p className="text-gray-600">
            {assignmentId ? 'Submit your assignment' : 'View your submitted assignments'}
          </p>
        </div>

        {assignmentId && assignment ? (
          <Card className="mb-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{assignment.title}</h2>
              <p className="text-gray-600 mb-4">{assignment.description}</p>
              <div className="flex items-center text-sm text-gray-500">
                <i className="fas fa-calendar-alt mr-2"></i>
                Deadline: {new Date(assignment.deadline).toLocaleString()}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <i className="fas fa-file-upload mr-2 text-gray-400"></i>
                  Upload Assignment File
                </label>
                <input
                  type="file"
                  onChange={(e) => setFile(e.target.files[0])}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 file:mr-4 file:py-2 file:px-4 file:rounded-l-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  required
                />
                <p className="mt-2 text-sm text-gray-500">
                  Supported formats: PDF, DOC, DOCX, TXT, images, etc.
                </p>
              </div>
              <Button type="submit" size="lg">
                <i className="fas fa-paper-plane mr-2"></i>
                Submit Assignment
              </Button>
            </form>
          </Card>
        ) : (
          <Card>
            <div className="flex items-center mb-6">
              <i className="fas fa-history text-2xl text-green-600 mr-3"></i>
              <h2 className="text-2xl font-bold text-gray-900">My Submissions</h2>
            </div>

            {submissions.length === 0 ? (
              <div className="text-center py-12">
                <i className="fas fa-inbox text-6xl text-gray-300 mb-4"></i>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No submissions yet</h3>
                <p className="text-gray-600 mb-6">You haven't submitted any assignments yet.</p>
                <Link to="/assignments">
                  <Button variant="primary">
                    <i className="fas fa-plus mr-2"></i>
                    View Available Assignments
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {submissions.map(s => {
                  const ass = assignments.find(a => a.id === s.assignmentId);
                  return (
                    <div key={s.id} className="border border-gray-200 rounded-lg p-6 hover:bg-gray-50 transition duration-200">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex-1 mb-4 lg:mb-0">
                          <div className="flex items-center mb-2">
                            <i className="fas fa-file-alt text-blue-600 mr-3 text-lg"></i>
                            <h3 className="text-lg font-semibold text-gray-900">{ass?.title || 'Unknown Assignment'}</h3>
                          </div>
                          <div className="ml-8 space-y-2">
                            <div className="flex items-center text-sm text-gray-600">
                              <i className="fas fa-file mr-2"></i>
                              <span className="font-medium">{s.fileName}</span>
                            </div>
                            {s.fileData && (
                              <div className="flex items-center">
                                <i className="fas fa-download mr-2 text-blue-500"></i>
                                <a
                                  href={s.fileData}
                                  download={s.fileName}
                                  className="text-blue-600 hover:text-blue-800 font-medium transition duration-200"
                                >
                                  View/Download File
                                </a>
                              </div>
                            )}
                            <div className="flex items-center text-sm text-gray-500">
                              <i className="fas fa-calendar mr-2"></i>
                              Submitted: {new Date(s.submittedAt).toLocaleString()}
                            </div>
                          </div>
                        </div>
                        <div className="lg:ml-6">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                            <i className="fas fa-check-circle mr-2"></i>
                            Submitted
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        )}
      </div>
    </div>
  );
};

export default Submissions;