import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import Navbar from './Navbar';
import Card from './Card';
import Button from './Button';

const GradeSubmissions = () => {
  const [submissions, setSubmissions] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [grades, setGrades] = useState({});

  useEffect(() => {
    const storedSubmissions = localStorage.getItem('submissions');
    if (storedSubmissions) {
      setSubmissions(JSON.parse(storedSubmissions));
    }
    const storedAssignments = localStorage.getItem('assignments');
    if (storedAssignments) {
      setAssignments(JSON.parse(storedAssignments));
    }
    const storedGrades = localStorage.getItem('grades');
    if (storedGrades) {
      setGrades(JSON.parse(storedGrades));
    }
  }, []);

  const handleGrade = (submissionId, grade, feedback) => {
    const updatedGrades = { ...grades, [submissionId]: { grade, feedback } };
    setGrades(updatedGrades);
    localStorage.setItem('grades', JSON.stringify(updatedGrades));
    toast.success('Grade submitted!');
  };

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
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Academix</span> - Grade Submissions
          </h1>
          <p className="text-gray-600">Review and grade student assignment submissions</p>
        </div>

        {submissions.length === 0 ? (
          <Card className="text-center py-12">
            <i className="fas fa-inbox text-6xl text-gray-300 mb-4"></i>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No submissions yet</h3>
            <p className="text-gray-600">Student submissions will appear here for grading.</p>
          </Card>
        ) : (
          <div className="space-y-6">
            {submissions.map(s => {
              const assignment = assignments.find(a => a.id === s.assignmentId);
              const grade = grades[s.id];
              return (
                <Card key={s.id}>
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex-1 mb-6 lg:mb-0">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{assignment?.title}</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <i className="fas fa-user mr-2 text-gray-400"></i>
                          Student: {s.studentEmail}
                        </div>
                        <div className="flex items-center">
                          <i className="fas fa-file mr-2 text-gray-400"></i>
                          File: {s.fileName}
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
                        <div className="flex items-center">
                          <i className="fas fa-calendar mr-2 text-gray-400"></i>
                          Submitted: {new Date(s.submittedAt).toLocaleString()}
                        </div>
                      </div>
                      {grade && (
                        <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
                          <h4 className="font-semibold text-green-800 mb-2">Graded</h4>
                          <p className="text-green-700"><strong>Grade:</strong> {grade.grade}</p>
                          <p className="text-green-700"><strong>Feedback:</strong> {grade.feedback}</p>
                        </div>
                      )}
                    </div>

                    {!grade && (
                      <div className="lg:ml-6 lg:w-96">
                        <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                          <h4 className="font-semibold text-blue-800 mb-4">
                            <i className="fas fa-edit mr-2"></i>
                            Grade Submission
                          </h4>
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              const formData = new FormData(e.target);
                              handleGrade(s.id, formData.get('grade'), formData.get('feedback'));
                            }}
                            className="space-y-4"
                          >
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Grade
                              </label>
                              <input
                                type="text"
                                name="grade"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                placeholder="e.g., A, B+, 95/100"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Feedback
                              </label>
                              <textarea
                                name="feedback"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                rows="3"
                                placeholder="Provide constructive feedback..."
                              />
                            </div>
                            <Button type="submit" variant="success" className="w-full">
                              <i className="fas fa-check mr-2"></i>
                              Submit Grade
                            </Button>
                          </form>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default GradeSubmissions;