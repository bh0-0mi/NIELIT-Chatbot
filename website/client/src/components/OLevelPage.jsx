import React from 'react';
import { motion } from 'framer-motion';
import NielitLogo from './NielitLogo';

const OLevelPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <div className="flex items-center">
                <NielitLogo 
                  width="180" 
                  height="70" 
                  className="h-12 w-auto"
                />
              </div>
              <div className="border-l border-gray-300 h-12 mx-4"></div>
              <div className="flex flex-col">
                <h1 className="text-lg font-semibold">
                  <div className="text-gray-900">राष्ट्रीय इलेक्ट्रॉनिकी एवं सूचना प्रौद्योगिकी संस्थान, हरिद्वार</div>
                  <div className="text-gray-700">National Institute of Electronics & Information Technology, Haridwar</div>
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm font-semibold">Ministry of Electronics & Information Technology</div>
                <div className="text-sm">Government of India</div>
              </div>
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" 
                alt="Government of India Emblem" 
                className="h-14"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-lg shadow-lg p-8"
        >
          {/* Course Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-purple-800 mb-4">O-Level - Foundation Level IT Course</h1>
            <p className="text-xl text-gray-600">Comprehensive Information Technology Program</p>
            <div className="mt-4 flex justify-center space-x-4">
              <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">
                Duration: 1 Year (2 Semesters)
              </span>
              <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                Level: NSQF Level-4
              </span>
            </div>
          </div>

          {/* Course Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-2xl font-semibold text-purple-800 mb-4">Course Overview</h2>
              <p className="text-gray-700 leading-relaxed">
                O-Level is a foundation level course in Information Technology that provides comprehensive knowledge of computer applications, 
                programming, and web development. It's designed for those who want to start a career in IT and covers both theoretical and 
                practical aspects of modern computing technologies.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-purple-800 mb-4">Key Features</h2>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <span className="text-purple-600 mr-2">✓</span>
                  10+2 or equivalent qualification required
                </li>
                <li className="flex items-center">
                  <span className="text-purple-600 mr-2">✓</span>
                  NIELIT certification with government recognition
                </li>
                <li className="flex items-center">
                  <span className="text-purple-600 mr-2">✓</span>
                  Both online and offline modes available
                </li>
                <li className="flex items-center">
                  <span className="text-purple-600 mr-2">✓</span>
                  Project-based learning approach
                </li>
                <li className="flex items-center">
                  <span className="text-purple-600 mr-2">✓</span>
                  Industry-relevant curriculum
                </li>
              </ul>
            </div>
          </div>

          {/* Detailed Syllabus */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-purple-800 mb-6">Detailed Syllabus</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <SyllabusItem 
                  number="1" 
                  title="Information Technology Tools & Network Basics"
                  topics={[
                    "Computers & IT Gadgets",
                    "Hardware & Software types",
                    "Office tools: Word, Spreadsheet, Presentation",
                    "Networks, Internet, Digital Services",
                    "e-Governance, Social Media, Financial Tools"
                  ]}
                />
                <SyllabusItem 
                  number="2" 
                  title="Web Designing & Publishing"
                  topics={[
                    "HTML5, CSS, JavaScript",
                    "Client-Side Scripting: JS popups, events, forms",
                    "AngularJS basics",
                    "Web hosting, publishing, and optimization",
                    "Multimedia tools"
                  ]}
                />
                <SyllabusItem 
                  number="3" 
                  title="Programming and Problem Solving through Python"
                  topics={[
                    "Python Basics: Variables, Data Types, Control Statements",
                    "Algorithms & Flowcharts",
                    "Functions (in-built & user-defined)",
                    "File Handling, Modules",
                    "NumPy: Arrays, reshape, split/join"
                  ]}
                />
              </div>
              <div className="space-y-4">
                <SyllabusItem 
                  number="4" 
                  title="Internet of Things and Its Applications"
                  topics={[
                    "IoT Concepts, Architecture",
                    "Sensors, Actuators, Arduino/Raspberry Pi",
                    "Smart Devices and Applications",
                    "Security & Cloud integration"
                  ]}
                />
                <SyllabusItem 
                  number="5" 
                  title="Practical"
                  topics={[
                    "Hands-on from Modules M1 to M4",
                    "Tools: LibreOffice, Ubuntu, Arduino IDE, Python"
                  ]}
                />
                <SyllabusItem 
                  number="6" 
                  title="Project"
                  topics={[
                    "Real-life project applying theory and practical concepts",
                    "Time/resource management",
                    "Report writing, presentation"
                  ]}
                />
              </div>
            </div>
          </div>

          {/* Exam Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-purple-800 mb-6">Examination Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-purple-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-purple-800 mb-4">Theory Papers</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• 4 Theory Papers (M1-R5 to M4-R5)</li>
                  <li>• Duration: 3 hours each</li>
                  <li>• Total Marks: 100 per paper</li>
                  <li>• Multiple choice and descriptive questions</li>
                  <li>• Minimum passing marks: 50%</li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-green-800 mb-4">Practical & Project</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• 1 Practical Exam (PR1-R5)</li>
                  <li>• 1 Project Work (PJ1-R5)</li>
                  <li>• Total Marks: 200 (100 each)</li>
                  <li>• Module-specific practical tests</li>
                  <li>• Real-world project evaluation</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Fee Structure */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-purple-800 mb-6">Fee Structure</h2>
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-purple-800 text-white px-6 py-4">
                <h3 className="text-lg font-semibold">Course Fees</h3>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <h4 className="font-semibold text-purple-800">General Category</h4>
                    <p className="text-2xl font-bold text-purple-800">₹24000</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800">SC/ST/PH</h4>
                    <p className="text-2xl font-bold text-green-800">FREE</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800">Government Sponsored</h4>
                    <p className="text-2xl font-bold text-blue-800">₹12000</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Job Roles */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-purple-800 mb-6">Career Opportunities</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Web Designer",
                "Programmer",
                "System Analyst",
                "IoT Integrator",
                "UI Designer",
                "Software Developer",
                "IT Support Specialist",
                "Database Administrator",
                "Network Administrator"
              ].map((role, index) => (
                <div key={index} className="bg-purple-50 p-4 rounded-lg text-center">
                  <span className="text-purple-800 font-medium">{role}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Back Button */}
          <div className="text-center">
            <button
              onClick={() => window.location.href = '/'}
              className="bg-purple-800 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors font-medium"
            >
              ← Back to Main Page
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

const SyllabusItem = ({ number, title, topics }) => (
  <div className="bg-gray-50 p-4 rounded-lg">
    <div className="flex items-start space-x-3">
      <div className="bg-purple-800 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
        {number}
      </div>
      <div>
        <h3 className="font-semibold text-purple-800 mb-2">{title}</h3>
        <ul className="space-y-1 text-sm text-gray-700">
          {topics.map((topic, index) => (
            <li key={index} className="flex items-start">
              <span className="text-purple-600 mr-2 mt-1">•</span>
              {topic}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

export default OLevelPage; 