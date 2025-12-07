import React from 'react';
import NielitLogo from './NielitLogo';
import { motion } from 'framer-motion';

const IndustrialAutomation = ({ onNavigate }) => (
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
        className="bg-white rounded-lg shadow-lg p-8 max-w-4xl mx-auto"
      >
        {/* Course Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-indigo-800 mb-2">Industrial Automation using PLC & SCADA</h1>
          <p className="text-lg text-gray-600">Covers automation tools such as PLC, SCADA, HMI. Students learn ladder logic and SCADA programming applicable in industrial automation environments</p>
          <div className="mt-4">
            <span className="bg-indigo-100 text-indigo-800 px-4 py-2 rounded-full text-sm font-medium">
              Duration: 8 Weeks (80 hours)
            </span>
          </div>
        </div>

        {/* Course Description */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Description</h2>
          <p className="text-gray-700 leading-relaxed">
            Covers automation tools such as PLC, SCADA, HMI. Students learn ladder logic and SCADA programming applicable in industrial automation environments. 
            This comprehensive course provides hands-on experience with industrial automation technologies.
          </p>
        </div>

        {/* Course Content */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Content</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">PLC Fundamentals</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Industrial automation introduction</li>
                <li>• Relay operation and control</li>
                <li>• Siemens STEP-7 programming</li>
                <li>• Ladder logic programming</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Advanced PLC Programming</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Memory & Power circuits</li>
                <li>• Logic blocks and functions</li>
                <li>• Timers, counters, comparators</li>
                <li>• Interlocking and DB calls</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">SCADA Systems</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• SCADA basics and architecture</li>
                <li>• Communication tags setup</li>
                <li>• Alarm management systems</li>
                <li>• Recipe creation and management</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Advanced SCADA Features</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Historical data management</li>
                <li>• ODBC database connectivity</li>
                <li>• Report generation</li>
                <li>• Real-time monitoring</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Course Details */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Details</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800">Who Can Attend</h3>
                <p className="text-gray-700">Beginners, engineering students, aspiring PLC programmers or maintenance engineers</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Prerequisites</h3>
                <p className="text-gray-700">Basic computer knowledge</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Duration</h3>
                <p className="text-gray-700">8 Weeks (80 hours)</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Certificate</h3>
                <p className="text-gray-700">e-Certificate after 75% attendance & 50% marks in test</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Minimum Requirements</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800">Hardware Requirements</h3>
                <p className="text-gray-700">Windows PC with 4GB+ RAM</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Software Requirements</h3>
                <p className="text-gray-700">SIMATIC STEP-7, WinCC Flexible, .NET Framework 3.5</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Internet Requirements</h3>
                <p className="text-gray-700">Stable internet connection</p>
              </div>
            </div>
          </div>
        </div>

        {/* How to Apply */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">How to Apply</h2>
          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-gray-700 mb-4">Apply Here</p>
            <p className="text-gray-700 mb-4">Account Details:</p>
            <div className="space-y-2 text-gray-700">
              <p><strong>Name:</strong> NIELIT Haridwar</p>
              <p><strong>A/C No:</strong> 12922122001331</p>
              <p><strong>IFSC:</strong> PUNB0129210</p>
              <p><strong>Bank:</strong> PNB, Pentagon Mall, Haridwar</p>
            </div>
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Terms & Conditions</h2>
          <div className="bg-yellow-50 p-6 rounded-lg">
            <div className="space-y-2 text-gray-700">
              <p>• No refund if session missed from candidate's side</p>
              <p>• Refund possible only if course is canceled by NIELIT and reschedule is not accepted</p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Coordinator</h2>
          <div className="bg-green-50 p-6 rounded-lg">
            <div className="space-y-2 text-gray-700">
              <p><strong>Name:</strong> Mr. Varun Mishra</p>
              <p><strong>Phone:</strong> 9368349990</p>
              <p><strong>Email:</strong> haridwar@nielit.gov.in</p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onNavigate('certificate-courses')}
            className="bg-indigo-700 text-white px-8 py-3 rounded-lg hover:bg-indigo-600 transition-colors font-medium"
          >
            ← Back to Certificate Courses
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-700 transition-colors font-medium"
          >
            ← Back to Main Page
          </button>
        </div>
      </motion.div>
    </main>
  </div>
);

export default IndustrialAutomation; 