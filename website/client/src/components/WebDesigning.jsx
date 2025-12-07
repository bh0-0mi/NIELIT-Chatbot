import React from 'react';
import NielitLogo from './NielitLogo';
import { motion } from 'framer-motion';

const WebDesigning = ({ onNavigate }) => (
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
          <h1 className="text-3xl font-bold text-green-600 mb-2">Web Designing</h1>
          <p className="text-lg text-gray-600">Focuses on creating effective web pages through solid foundations in design principles and hands-on use of HTML, CSS, JavaScript.</p>
          <div className="mt-4">
            <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
              Duration: 4 Weeks / 6 Weeks (with 20-hour project)
            </span>
          </div>
        </div>

        {/* Course Description */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Description</h2>
          <p className="text-gray-700 leading-relaxed">
            Focuses on creating effective web pages through solid foundations in design principles and hands-on use of HTML, CSS, JavaScript. 
            This comprehensive course covers both theoretical design concepts and practical implementation.
          </p>
        </div>

        {/* Course Content */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Content</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Design & Development</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Web Design Principles</li>
                <li>• HTML Basics</li>
                <li>• CSS (incl. W3.CSS)</li>
                <li>• JavaScript</li>
              </ul>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Publishing & Deployment</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Web publishing & browsing</li>
                <li>• Responsive design techniques</li>
                <li>• Cross-browser compatibility</li>
                <li>• Real-world project work</li>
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
                <p className="text-gray-700">Beginners, college students, aspiring web designers</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Prerequisites</h3>
                <p className="text-gray-700">Basic computer knowledge</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Duration</h3>
                <p className="text-gray-700">4 Weeks / 6 Weeks (with 20-hour project)</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Certificate</h3>
                <p className="text-gray-700">e-Certificate (75% attendance + 50% in test)</p>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Minimum Requirements</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800">Hardware Requirements</h3>
                <p className="text-gray-700">PC with stable internet</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">Software Requirements</h3>
                <p className="text-gray-700">Text editor, web browser</p>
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
            <p className="text-gray-700 mb-4">Account Details as above</p>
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
            <p className="text-gray-700">Same as above.</p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Course Coordinator</h2>
          <div className="bg-green-50 p-6 rounded-lg">
            <div className="space-y-2 text-gray-700">
              <p><strong>Name:</strong> Mr. Kailash Chandra Joshi</p>
              <p><strong>Phone:</strong> 8171627088</p>
              <p><strong>Email:</strong> haridwar@nielit.gov.in</p>
              <div className="mt-4 pt-4 border-t border-green-200">
                <p><strong>Faculty:</strong> Ms. Anjali Dhingan (8+ years experience)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onNavigate('certificate-courses')}
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-500 transition-colors font-medium"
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

export default WebDesigning; 