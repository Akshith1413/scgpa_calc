import React, { useState } from "react";
import {
  Plus,
  Trash2,
  Calculator,
  BookOpen,
  User,
  Hash,
  Award,
  TrendingUp,
  Info,
  X,
  BarChart3,
  Target,
  FileText,
  GraduationCap,
  Minus,
  Maximize2,
  Divide,
  School,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

const StudentGradingSystem = () => {
  const [collegeName, setCollegeName] = useState("");
  const [collegeAddress, setCollegeAddress] = useState("");
  const [collegePhone, setCollegePhone] = useState("");
  const [collegeEmail, setCollegeEmail] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [studentName, setStudentName] = useState("");
  const [subjects, setSubjects] = useState([{ name: "", mark: 0, credit: 0 }]);
  const [totalMarks, setTotalMarks] = useState(null);
  const [showAverage, setShowAverage] = useState(false);
  const [average, setAverage] = useState(null);
  const [showSgpaOption, setShowSgpaOption] = useState(false);
  const [sgpa, setSgpa] = useState(null);
  const [sgpaDetails, setSgpaDetails] = useState([]);
  const [showGradeScale, setShowGradeScale] = useState(false);
  const [stats, setStats] = useState({
    minimum: null,
    maximum: null,
    median: null,
  });

  const gradeScale = {
    O: { points: 10, rating: "Outstanding", minMarks: 90, color: "from-purple-600 to-indigo-600" },
    "A+": { points: 9.5, rating: "Excellent", minMarks: 85, color: "from-blue-600 to-cyan-600" },
    A: { points: 9, rating: "Very Good", minMarks: 80, color: "from-teal-600 to-emerald-600" },
    "B+": { points: 8, rating: "Good", minMarks: 75, color: "from-green-600 to-lime-600" },
    B: { points: 7, rating: "Above Average", minMarks: 70, color: "from-yellow-600 to-amber-600" },
    C: { points: 6, rating: "Average", minMarks: 60, color: "from-orange-600 to-amber-600" },
    P: { points: 5, rating: "Pass", minMarks: 50, color: "from-red-600 to-pink-600" },
    F: { points: 0, rating: "Fail", minMarks: 0, color: "from-gray-600 to-slate-600" },
  };

  const addSubject = () => {
    setSubjects([...subjects, { name: "", mark: 0, credit: 0 }]);
  };

  const removeSubject = (index) => {
    if (subjects.length > 1) {
      setSubjects(subjects.filter((_, i) => i !== index));
    }
  };

  const updateSubject = (index, field, value) => {
    const updated = [...subjects];
    updated[index][field] = field === "name" ? value : parseFloat(value) || 0;
    setSubjects(updated);
  };

  const getGradeFromMarks = (marks) => {
    if (marks >= 90) return "O";
    if (marks >= 85) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 75) return "B+";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 50) return "P";
    return "F";
  };

  const calculateTotal = () => {
    const total = subjects.reduce((sum, subject) => sum + subject.mark, 0);
    setTotalMarks(total);
    setShowAverage(false);
    setAverage(null);
    setShowSgpaOption(true);
    setSgpa(null);
    setSgpaDetails([]);
    setStats({ minimum: null, maximum: null, median: null });
  };

  const handleAverageChoice = (choice) => {
    if (choice === "yes") {
      const avg = totalMarks / subjects.length;
      setAverage(avg);
    }
    setShowAverage(true);
  };

  const calculateSGPA = () => {
    const hasAllCredits = subjects.every(
      (subject) => subject.credit > 0 && subject.name.trim() !== ""
    );

    if (!hasAllCredits) {
      alert("Please enter credits for all subjects before calculating SGPA");
      return;
    }

    let totalCreditPoints = 0;
    let totalCredits = 0;
    const details = [];

    subjects.forEach((subject) => {
      const grade = getGradeFromMarks(subject.mark);
      const gradePoint = gradeScale[grade].points;
      const creditPoints = subject.credit * gradePoint;

      totalCreditPoints += creditPoints;
      totalCredits += subject.credit;

      details.push({
        subject: subject.name,
        mark: subject.mark,
        credit: subject.credit,
        grade: grade,
        gradePoint: gradePoint,
        creditPoints: creditPoints,
      });
    });

    const calculatedSgpa =
      totalCredits > 0 ? totalCreditPoints / totalCredits : 0;
    setSgpa(calculatedSgpa.toFixed(2));
    setSgpaDetails(details);
  };

  const getSgpaGrade = () => {
    if (!sgpa) return "";
    const sgpaValue = parseFloat(sgpa);

    if (sgpaValue >= 9.5) return "O";
    if (sgpaValue >= 9.0) return "A+";
    if (sgpaValue >= 8.5) return "A";
    if (sgpaValue >= 7.5) return "B+";
    if (sgpaValue >= 6.5) return "B";
    if (sgpaValue >= 5.5) return "C";
    if (sgpaValue >= 5.0) return "P";
    return "F";
  };

  const calculateMinimum = () => {
    const marks = subjects.map((subject) => subject.mark);
    const min = Math.min(...marks);
    setStats({ ...stats, minimum: min });
  };

  const calculateMaximum = () => {
    const marks = subjects.map((subject) => subject.mark);
    const max = Math.max(...marks);
    setStats({ ...stats, maximum: max });
  };

  const calculateMedian = () => {
    const marks = subjects.map((subject) => subject.mark).sort((a, b) => a - b);
    const middle = Math.floor(marks.length / 2);
    const median =
      marks.length % 2 === 0
        ? (marks[middle - 1] + marks[middle]) / 2
        : marks[middle];
    setStats({ ...stats, median: median });
  };

  const getCurrentProgress = () => {
    const filledSubjects = subjects.filter((s) => s.name.trim() !== "");
    const totalSubjects = subjects.length;
    const hasStudentInfo =
      rollNumber.trim() !== "" && studentName.trim() !== "";
    return {
      subjectsProgress: (filledSubjects.length / totalSubjects) * 100,
      hasStudentInfo,
      filledSubjects: filledSubjects.length,
      totalSubjects,
    };
  };

  const progress = getCurrentProgress();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8 font-sans">
      <div className="max-w-4xl mx-auto p-4">
       
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="p-3 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg">
              <GraduationCap className="text-white" size={24} />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              Academic Performance Analyzer
            </h1>
          </div>
          <p className="text-slate-600 text-sm max-w-xl mx-auto leading-relaxed">
            Comprehensive academic evaluation with detailed grade analysis and SGPA calculation
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <button
              onClick={() => setShowGradeScale(true)}
              className="bg-white/90 text-slate-700 px-4 py-2 rounded-lg hover:bg-white transition-all shadow-md border border-white/50 flex items-center gap-2 text-sm font-medium hover:shadow-lg"
            >
              <Info size={16} />
              View Grade Scale
            </button>
          </div>
        </div>

        
        <div className="space-y-6">
          
          <div className="bg-white/90 rounded-xl shadow-lg p-6 border border-white/50 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow">
                <School className="text-white" size={18} />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Institution Information</h2>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <School size={14} />
                  Institution Name
                </label>
                <input
                  type="text"
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  className="w-full px-4 py-2 text-sm bg-white/95 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-blue-300"
                  placeholder="Enter institution name"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <MapPin size={14} />
                  Address
                </label>
                <input
                  type="text"
                  value={collegeAddress}
                  onChange={(e) => setCollegeAddress(e.target.value)}
                  className="w-full px-4 py-2 text-sm bg-white/95 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-blue-300"
                  placeholder="Enter institution address"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Phone size={14} />
                    Contact Number
                  </label>
                  <input
                    type="text"
                    value={collegePhone}
                    onChange={(e) => setCollegePhone(e.target.value)}
                    className="w-full px-4 py-2 text-sm bg-white/95 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-blue-300"
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                    <Mail size={14} />
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={collegeEmail}
                    onChange={(e) => setCollegeEmail(e.target.value)}
                    className="w-full px-4 py-2 text-sm bg-white/95 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-blue-300"
                    placeholder="Enter email address"
                  />
                </div>
              </div>
            </div>
          </div>

          
          <div className="bg-white/90 rounded-xl shadow-lg p-6 border border-white/50 backdrop-blur-sm">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-lg shadow">
                <User className="text-white" size={18} />
              </div>
              <h2 className="text-xl font-bold text-slate-800">Student Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Hash size={14} />
                  Student ID
                </label>
                <input
                  type="text"
                  value={rollNumber}
                  onChange={(e) => setRollNumber(e.target.value)}
                  className="w-full px-4 py-2 text-sm bg-white/95 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-blue-300"
                  placeholder="Enter student ID"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <User size={14} />
                  Full Name
                </label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full px-4 py-2 text-sm bg-white/95 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm hover:border-blue-300"
                  placeholder="Enter student name"
                />
              </div>
            </div>
          </div>

          
          <div className="bg-white/90 rounded-xl shadow-lg p-6 border border-white/50 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg shadow">
                  <BookOpen className="text-white" size={18} />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Academic Subjects</h2>
              </div>
              <button
                onClick={addSubject}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-2 rounded-lg hover:from-emerald-600 hover:to-teal-700 shadow-md flex items-center gap-2 text-sm font-medium transition-all hover:shadow-lg"
              >
                <Plus size={16} />
                Add Subject
              </button>
            </div>

            <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
              {subjects.map((subject, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-slate-50 to-white rounded-xl p-4 border border-slate-200 shadow-sm hover:shadow-md transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-slate-600 mb-2">
                        Subject Name
                      </label>
                      <input
                        type="text"
                        value={subject.name}
                        onChange={(e) =>
                          updateSubject(index, "name", e.target.value)
                        }
                        className="w-full px-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all hover:border-blue-300"
                        placeholder={`Subject ${index + 1}`}
                      />
                    </div>
                    {subjects.length > 1 && (
                      <button
                        onClick={() => removeSubject(index)}
                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-all mt-6"
                        title="Remove Subject"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">
                        Marks Obtained
                      </label>
                      <input
                        type="number"
                        value={subject.mark}
                        onChange={(e) =>
                          updateSubject(index, "mark", e.target.value)
                        }
                        className="w-full px-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all hover:border-blue-300"
                        min="0"
                        max="100"
                        placeholder="0-100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-600 mb-2">
                        Credit Hours
                      </label>
                      <input
                        type="number"
                        value={subject.credit}
                        onChange={(e) =>
                          updateSubject(index, "credit", e.target.value)
                        }
                        className="w-full px-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all hover:border-blue-300"
                        min="0"
                        step="0.5"
                        placeholder="Credit value"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

       
            <button
              onClick={calculateTotal}
              disabled={progress.filledSubjects === 0}
              className={`w-full mt-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg shadow-md flex items-center justify-center gap-2 font-semibold text-sm transition-all hover:shadow-lg ${progress.filledSubjects === 0 ? 'opacity-50 cursor-not-allowed' : 'hover:from-blue-700 hover:to-indigo-700'}`}
            >
              <Calculator size={18} />
              Calculate Results
            </button>
          </div>

          
          {(totalMarks !== null || sgpa) && (
            <div className="space-y-6">
              
              {totalMarks !== null && (
                <div className="bg-white/90 rounded-xl shadow-lg p-6 border border-white/50 backdrop-blur-sm">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2 bg-gradient-to-r from-purple-500 to-violet-600 rounded-lg shadow">
                      <TrendingUp className="text-white" size={18} />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">
                      Academic Results
                    </h2>
                  </div>

                  <div className="space-y-5">
                    
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-200 shadow-sm">
                      <div className="text-center">
                        <p className="text-sm font-semibold text-blue-800 mb-2">
                          Total Marks Obtained
                        </p>
                        <p className="text-3xl font-bold text-blue-600">
                          {totalMarks}
                        </p>
                        <p className="text-sm text-blue-600 mt-2">
                          out of {subjects.length * 100} possible
                        </p>
                      </div>
                    </div>

                  
                    <div className="grid grid-cols-3 gap-3">
                      <button
                        onClick={calculateMinimum}
                        className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-lg p-3 border border-amber-200 hover:shadow-md transition-all flex flex-col items-center justify-center"
                      >
                        <Minus size={18} className="text-amber-600 mb-2" />
                        <span className="text-sm font-medium text-amber-800">
                          Minimum
                        </span>
                      </button>
                      <button
                        onClick={calculateMaximum}
                        className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-3 border border-green-200 hover:shadow-md transition-all flex flex-col items-center justify-center"
                      >
                        <Maximize2 size={18} className="text-green-600 mb-2" />
                        <span className="text-sm font-medium text-green-800">
                          Maximum
                        </span>
                      </button>
                      <button
                        onClick={calculateMedian}
                        className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-3 border border-purple-200 hover:shadow-md transition-all flex flex-col items-center justify-center"
                      >
                        <Divide size={18} className="text-purple-600 mb-2" />
                        <span className="text-sm font-medium text-purple-800">
                          Median
                        </span>
                      </button>
                    </div>

                    
                    {(stats.minimum !== null ||
                      stats.maximum !== null ||
                      stats.median !== null) && (
                      <div className="bg-gradient-to-r from-slate-50 to-white rounded-xl p-4 border border-slate-200 shadow-sm">
                        <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2 text-base">
                          <BarChart3 size={16} />
                          Performance Statistics
                        </h3>
                        <div className="grid grid-cols-3 gap-3">
                          {stats.minimum !== null && (
                            <div className="bg-amber-50 rounded-lg p-3 text-center border border-amber-100 shadow-sm">
                              <p className="text-xs text-amber-700 mb-1">
                                Minimum
                              </p>
                              <p className="font-bold text-amber-800 text-xl">
                                {stats.minimum}
                              </p>
                            </div>
                          )}
                          {stats.maximum !== null && (
                            <div className="bg-green-50 rounded-lg p-3 text-center border border-green-100 shadow-sm">
                              <p className="text-xs text-green-700 mb-1">
                                Maximum
                              </p>
                              <p className="font-bold text-green-800 text-xl">
                                {stats.maximum}
                              </p>
                            </div>
                          )}
                          {stats.median !== null && (
                            <div className="bg-purple-50 rounded-lg p-3 text-center border border-purple-100 shadow-sm">
                              <p className="text-xs text-purple-700 mb-1">
                                Median
                              </p>
                              <p className="font-bold text-purple-800 text-xl">
                                {stats.median}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                   
                    {!showAverage && (
                      <div className="bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl p-4 border border-amber-200 shadow-sm">
                        <p className="text-slate-700 mb-3 font-medium text-sm">
                          Would you like to calculate the average marks?
                        </p>
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleAverageChoice("yes")}
                            className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 rounded-lg hover:from-green-600 hover:to-emerald-700 shadow-md text-sm font-medium transition-all hover:shadow-lg"
                          >
                            Calculate Average
                          </button>
                          <button
                            onClick={() => handleAverageChoice("no")}
                            className="flex-1 bg-gradient-to-r from-slate-500 to-gray-600 text-white py-2 rounded-lg hover:from-slate-600 hover:to-gray-700 shadow-md text-sm font-medium transition-all hover:shadow-lg"
                          >
                            Skip
                          </button>
                        </div>
                      </div>
                    )}

                  
                    {showAverage && average && (
                      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200 shadow-sm">
                        <div className="text-center">
                          <p className="text-sm font-semibold text-green-800 mb-2">
                            Average Marks
                          </p>
                          <p className="text-3xl font-bold text-green-600">
                            {average.toFixed(2)}%
                          </p>
                          <div className="mt-3">
                            <span className={`inline-flex items-center gap-1 bg-white/80 rounded-full px-4 py-1 text-xs font-bold ${gradeScale[getGradeFromMarks(average)].color.replace('from-', 'bg-').replace('to-', 'bg-').split(' ')[0]} text-white`}>
                              Grade: {getGradeFromMarks(average)}
                            </span>
                            <p className="text-sm text-green-600 mt-2">
                              {gradeScale[getGradeFromMarks(average)]?.rating}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                 
                    {showSgpaOption && (
                      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-200 shadow-sm">
                        <p className="text-slate-700 mb-3 font-medium text-sm">
                          Calculate Semester Grade Point Average (SGPA)?
                        </p>
                        <button
                          onClick={calculateSGPA}
                          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-indigo-700 shadow-md flex items-center justify-center gap-2 text-sm font-medium transition-all hover:shadow-lg"
                        >
                          <Calculator size={16} />
                          Calculate SGPA
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

             
              {sgpa && (
                <div className="bg-white/90 rounded-xl shadow-lg p-6 border border-white/50 backdrop-blur-sm">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="p-2 bg-gradient-to-r from-violet-500 to-purple-600 rounded-lg shadow">
                      <Award className="text-white" size={18} />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">SGPA Results</h2>
                  </div>

                  
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-5 mb-5 border border-indigo-200 shadow-sm">
                    <div className="text-center">
                      <p className="text-sm font-semibold text-indigo-800 mb-2">
                        Semester Grade Point Average
                      </p>
                      <p className="text-4xl font-bold text-indigo-600 mb-2">
                        {sgpa}
                      </p>
                      <span className={`inline-flex items-center gap-1 bg-white/80 rounded-full px-4 py-1 text-xs font-bold ${gradeScale[getSgpaGrade()].color.replace('from-', 'bg-').replace('to-', 'bg-').split(' ')[0]} text-white`}>
                        Grade: {getSgpaGrade()}
                      </span>
                      <p className="text-sm text-indigo-600 mt-3">
                        {gradeScale[getSgpaGrade()]?.rating}
                      </p>
                    </div>
                  </div>

                 
                  <div className="bg-gradient-to-r from-slate-50 to-white rounded-xl p-5 border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2 text-base">
                      <FileText size={16} />
                      Detailed Breakdown
                    </h3>
                    <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                      {sgpaDetails.map((detail, index) => (
                        <div
                          key={index}
                          className="bg-white rounded-lg p-3 border border-slate-200 shadow-sm text-sm"
                        >
                          <div className="flex justify-between items-start mb-2">
                            <span className="font-medium text-slate-700">
                              {detail.subject}
                            </span>
                            <span className={`font-bold text-white bg-gradient-to-r ${gradeScale[detail.grade].color} px-3 py-1 rounded-full text-xs`}>
                              {detail.grade}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-slate-600">
                            <div>Marks: {detail.mark}</div>
                            <div>Credit: {detail.credit}</div>
                            <div>Grade Point: {detail.gradePoint}</div>
                            <div>Credit Points: {detail.creditPoints}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                  
                    <div className="mt-4 pt-4 border-t border-slate-200">
                      <div className="bg-indigo-50 rounded-lg p-3 text-sm shadow-sm">
                        <p className="text-slate-700 mb-2">
                          <strong>Formula:</strong> SGPA = Σ(Credit × Grade Point) /
                          Σ(Credit)
                        </p>
                        <div className="flex justify-between">
                          <span className="text-slate-700">
                            <strong>Total Credit Points:</strong>{" "}
                            {sgpaDetails.reduce(
                              (sum, d) => sum + d.creditPoints,
                              0
                            )}
                          </span>
                          <span className="text-slate-700">
                            <strong>Total Credits:</strong>{" "}
                            {sgpaDetails.reduce((sum, d) => sum + d.credit, 0)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Progress Dashboard */}
            <div className="bg-white/90 rounded-xl shadow-lg p-6 border border-white/50 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg shadow">
                  <BarChart3 className="text-white" size={18} />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Progress Dashboard</h2>
              </div>

              <div className="space-y-4">
           
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-slate-700 text-sm">
                      Student Information
                    </h3>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        progress.hasStudentInfo
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {progress.hasStudentInfo ? "Complete" : "Incomplete"}
                    </div>
                  </div>
                  <div className="text-sm text-slate-600">
                    {progress.hasStudentInfo
                      ? "All student details have been entered"
                      : "Please enter student ID and name"}
                  </div>
                </div>

                
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-slate-700 text-sm">
                      Subjects Completion
                    </h3>
                    <span className="text-sm font-medium text-slate-600">
                      {progress.filledSubjects}/{progress.totalSubjects}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2.5 mb-2">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-600 h-2.5 rounded-full transition-all"
                      style={{ width: `${progress.subjectsProgress}%` }}
                    ></div>
                  </div>
                  <div className="text-sm text-slate-600">
                    {progress.filledSubjects} of {progress.totalSubjects}{" "}
                    subjects completed
                  </div>
                </div>

              
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-gradient-to-r from-slate-50 to-white rounded-lg p-3 border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText size={14} className="text-slate-500" />
                      <span className="text-sm font-medium text-slate-600">
                        Subjects
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-slate-800">
                      {subjects.length}
                    </div>
                  </div>
                  <div className="bg-gradient-to-r from-slate-50 to-white rounded-lg p-3 border border-slate-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-2">
                      <Target size={14} className="text-slate-500" />
                      <span className="text-sm font-medium text-slate-600">
                        Total Credits
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-slate-800">
                      {subjects.reduce((sum, s) => sum + s.credit, 0)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

           
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-6 border border-amber-200 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg shadow">
                  <Info className="text-white" size={18} />
                </div>
                <h3 className="text-xl font-bold text-amber-800">
                  How to Use This Tool
                </h3>
              </div>
              <div className="space-y-3 text-sm text-amber-700">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-amber-800 font-bold text-xs mt-0.5">
                    1
                  </div>
                  <div>Enter your institution and personal details in the respective sections</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-amber-800 font-bold text-xs mt-0.5">
                    2
                  </div>
                  <div>Add all your academic subjects along with marks obtained and credit hours</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-amber-800 font-bold text-xs mt-0.5">
                    3
                  </div>
                  <div>Click "Calculate Results" to process your academic performance</div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-amber-200 rounded-full flex items-center justify-center text-amber-800 font-bold text-xs mt-0.5">
                    4
                  </div>
                  <div>Explore detailed statistics, average marks, and SGPA calculation</div>
                </div>
                <div className="pt-3 mt-3 border-t border-amber-200 text-xs text-amber-600">
                  Note: All calculations are performed locally in your browser. Your data is never sent to any server.
                </div>
              </div>
            </div>
          </div>
        </div>

      
        {showGradeScale && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="text-xl font-bold text-slate-800">
                    Academic Grade Scale
                  </h3>
                  <button
                    onClick={() => setShowGradeScale(false)}
                    className="text-slate-400 hover:text-slate-600 p-1 hover:bg-slate-100 rounded-lg transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="space-y-3">
                  {Object.entries(gradeScale).map(([grade, info]) => (
                    <div
                      key={grade}
                      className="flex justify-between items-center py-3 px-4 bg-gradient-to-r from-slate-50 to-white rounded-xl border border-slate-200 hover:shadow-md transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 bg-gradient-to-r ${info.color} rounded-lg flex items-center justify-center shadow`}>
                          <span className="font-bold text-white text-sm">
                            {grade}
                          </span>
                        </div>
                        <div>
                          <div className="font-semibold text-slate-800 text-sm">
                            {info.rating}
                          </div>
                          <div className="text-xs text-slate-600">
                            {info.minMarks}+ marks
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-indigo-600 text-base">
                          {info.points} pts
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-slate-200 text-sm text-slate-600">
                  <p className="font-medium">Grading System Notes:</p>
                  <ul className="list-disc pl-5 space-y-1 mt-2">
                    <li>O (Outstanding) represents exceptional performance</li>
                    <li>F (Fail) indicates performance below passing standards</li>
                    <li>SGPA is calculated based on credit hours and grade points</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentGradingSystem;