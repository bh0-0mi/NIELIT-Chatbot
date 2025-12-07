import React from 'react';
import { motion } from 'framer-motion';
import NielitLogo from './NielitLogo';

const CCCPage = () => {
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
            <h1 className="text-4xl font-bold text-purple-800 mb-4">CCC - Course on Computer Concepts</h1>
            <p className="text-xl text-gray-600">Basic Computer Literacy Program</p>
            <div className="mt-4 flex justify-center space-x-4">
              <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">
                Duration: 2 Months
              </span>
              <span className="bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                Level: NSQF Level-2
              </span>
            </div>
          </div>

          {/* Course Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-2xl font-semibold text-purple-800 mb-4">Course Overview</h2>
              <p className="text-gray-700 leading-relaxed">
                CCC (Course on Computer Concepts) is a basic computer literacy program designed to provide practical knowledge of computer applications. 
                It covers essential computer skills needed for day-to-day office work and personal use. This course is perfect for beginners wanting 
                to learn computer basics, office tools, and internet usage.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-purple-800 mb-4">Key Features</h2>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center">
                  <span className="text-purple-600 mr-2">✓</span>
                  No minimum qualification required
                </li>
                <li className="flex items-center">
                  <span className="text-purple-600 mr-2">✓</span>
                  Government recognized certificate
                </li>
                <li className="flex items-center">
                  <span className="text-purple-600 mr-2">✓</span>
                  Both online and offline modes available
                </li>
                <li className="flex items-center">
                  <span className="text-purple-600 mr-2">✓</span>
                  Flexible timing options
                </li>
                <li className="flex items-center">
                  <span className="text-purple-600 mr-2">✓</span>
                  Hands-on practical training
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
                  title="Introduction to Computer"
                  topics={[
                    "Evolution, IT gadgets",
                    "Hardware: CPU, Input/Output devices, Memory, Storage",
                    "Software: Application/System/Utility software",
                    "Mobile Apps"
                  ]}
                />
                <SyllabusItem 
                  number="2" 
                  title="Operating System"
                  topics={[
                    "OS Basics for desktop/laptop and mobile",
                    "Task Bar, Icons, Running applications",
                    "Settings: Mouse, Date/Time, Display",
                    "File/folder handling"
                  ]}
                />
                <SyllabusItem 
                  number="3" 
                  title="Word Processing"
                  topics={[
                    "Interface: Menu/Title bars, sidebars",
                    "Create, Save, Print documents",
                    "Text manipulation: Font, Styles",
                    "Tables: Insert, format, borders",
                    "Mail Merge and Shortcut Keys"
                  ]}
                />
                <SyllabusItem 
                  number="4" 
                  title="Spreadsheet"
                  topics={[
                    "Cells: Data entry, formatting",
                    "Formulas and functions (SUM, AVG, MAX)",
                    "Charts: Bar, Pie, Line",
                    "Sorting/Filtering"
                  ]}
                />
                <SyllabusItem 
                  number="5" 
                  title="Presentation"
                  topics={[
                    "Create using templates",
                    "Insert/Edit text, multimedia",
                    "Master slide, transitions",
                    "Aesthetic enhancements"
                  ]}
                />
              </div>
              <div className="space-y-4">
                <SyllabusItem 
                  number="6" 
                  title="Internet and WWW"
                  topics={[
                    "LAN/WAN, Network Topologies",
                    "IP Address, ISP, Internet Protocols",
                    "Browsers and Search Engines"
                  ]}
                />
                <SyllabusItem 
                  number="7" 
                  title="Email & Social Media"
                  topics={[
                    "Email Structure, Send/Reply/Forward",
                    "Social Networks: Facebook, Instagram",
                    "Messaging apps: WhatsApp, Telegram"
                  ]}
                />
                <SyllabusItem 
                  number="8" 
                  title="Digital Financial Tools"
                  topics={[
                    "UPI, AEPS, USSD",
                    "Cards, eWallet, PoS",
                    "Internet Banking: NEFT, RTGS"
                  ]}
                />
                <SyllabusItem 
                  number="9" 
                  title="Cyber Security"
                  topics={[
                    "Basic concepts",
                    "Securing PCs and Smartphones"
                  ]}
                />
                <SyllabusItem 
                  number="10" 
                  title="Future Skills"
                  topics={[
                    "IoT, Big Data, Cloud",
                    "AI, Blockchain, 3D Printing"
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
                <h3 className="text-lg font-semibold text-purple-800 mb-4">Theory Exam</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Duration: 90 minutes</li>
                  <li>• Total Marks: 100</li>
                  <li>• Question Type: 100 Multiple Choice Questions</li>
                  <li>• No negative marking</li>
                  <li>• Mode: Online</li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-green-800 mb-4">Practical Exam</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• Duration: 60 minutes</li>
                  <li>• Total Marks: 100</li>
                  <li>• Hands-on computer test</li>
                  <li>• Tests MS Office and basic computer skills</li>
                  <li>• Passing criteria: 50% in both theory and practical</li>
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
                    <p className="text-2xl font-bold text-purple-800">₹2100</p>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <h4 className="font-semibold text-green-800">SC/ST/PH</h4>
                    <p className="text-2xl font-bold text-green-800">FREE</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-800">Registration Fee</h4>
                    <p className="text-2xl font-bold text-blue-800">₹500</p>
                    <p className="text-sm text-gray-600">(All categories)</p>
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
                "Computer Operator",
                "Data Entry Operator",
                "Social Media Operator",
                "Office Assistant",
                "Customer Service Representative",
                "Basic IT Support Staff"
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

export default CCCPage; 