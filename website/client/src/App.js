import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { Send, MessageSquare, Minimize2, Loader2, Languages } from 'lucide-react';

// --- Import Local Components from 'components' folder ---
// Note the './components/' prefix
import NielitLogo from './components/NielitLogo';
import CCCPage from './components/CCCPage';
import OLevelPage from './components/OLevelPage';
import WebDesigning from './components/WebDesigning';
import WebDevelopment from './components/WebDevelopment';
import PythonProgramming from './components/PythonProgramming';
import MachineLearning from './components/MachineLearning';
import IoTArduino from './components/IoTArduino';
import IndustrialAutomation from './components/IndustrialAutomation';
import FinancialAccounting from './components/FinancialAccounting';

// --- TRANSLATION DATA ---
const translations = {
  en: {
    ministry: "Ministry of Electronics & Information Technology",
    govt: "Government of India",
    portalBtn: "Student Portal",
    bannerTitle: "Master Your Digital Skills",
    bannerDesc: "Official NIELIT courses for government jobs and professional career growth.",
    cccTitle: "CCC",
    cccSubtitle: "Course on Computer Concepts",
    olevelTitle: "'O' Level",
    olevelSubtitle: "Foundation IT Course",
    duration: "Duration",
    level: "Level",
    whyCCC: "Why choose CCC?",
    whyOLevel: "Why choose 'O' Level?",
    admissionTitle: "Admission Process",
    onlineMode: "Online Mode",
    onlineDesc: "Visit the student.nielit.gov.in portal. Register as a direct candidate or through an accredited institute.",
    offlineMode: "Offline Mode",
    offlineDesc: "Visit NIELIT Haridwar or Dehradun centers (Mon-Fri, 9:00 AM - 5:30 PM) to submit your application form physically.",
    seatsBanner: "Limited Seats Available",
    haridwar: "HARIDWAR",
    dehradun: "DEHRADUN",
    footer: "© 2025 NIELIT Haridwar. All rights reserved.",
    chatGreeting: "Hello! I am the NIELIT Assistant. Ask me about CCC or O Level courses.",
    chatPlaceholder: "Type your query...",
    chatPowered: "Powered by Rasa AI",
    chatWithUs: "Chat with us",
    benefits: {
      ccc: [
        "Mandatory for many State & Central Govt clerks/patwari jobs.",
        "Learn MS Office, Internet, Digital Finance basics.",
        "No minimum educational qualification required.",
        "Exam conducted online every month."
      ],
      olevel: [
        "Equivalent to Foundation Level Diploma in Computers.",
        "Learn Python, Web Design, IoT, and IT Tools.",
        "Eligibility: 10+2 or ITI Certificate.",
        "Opens doors to Programmer Assistant & Web Designer roles."
      ]
    }
  },
  hi: {
    ministry: "इलेक्ट्रॉनिकी और सूचना प्रौद्योगिकी मंत्रालय",
    govt: "भारत सरकार",
    portalBtn: "छात्र पोर्टल",
    bannerTitle: "अपने डिजिटल कौशल में महारत हासिल करें",
    bannerDesc: "सरकारी नौकरियों और पेशेवर करियर विकास के लिए आधिकारिक NIELIT पाठ्यक्रम।",
    cccTitle: "सीसीसी (CCC)",
    cccSubtitle: "कंप्यूटर अवधारणाओं पर पाठ्यक्रम",
    olevelTitle: "'ओ' लेवल ('O' Level)",
    olevelSubtitle: "फाउंडेशन आईटी पाठ्यक्रम",
    duration: "अवधि",
    level: "स्तर",
    whyCCC: "CCC क्यों चुनें?",
    whyOLevel: "'O' Level क्यों चुनें?",
    admissionTitle: "प्रवेश प्रक्रिया",
    onlineMode: "ऑनलाइन माध्यम",
    onlineDesc: "student.nielit.gov.in पोर्टल पर जाएं। सीधे उम्मीदवार के रूप में या किसी मान्यता प्राप्त संस्थान के माध्यम से पंजीकरण करें।",
    offlineMode: "ऑफलाइन माध्यम",
    offlineDesc: "अपना आवेदन पत्र जमा करने के लिए NIELIT हरिद्वार या देहरादून केंद्रों (सोम-शुक्र, सुबह 9:00 - शाम 5:30) पर जाएं।",
    seatsBanner: "सीमित सीटें उपलब्ध हैं",
    haridwar: "हरिद्वार",
    dehradun: "देहरादून",
    footer: "© 2025 NIELIT हरिद्वार। सर्वाधिकार सुरक्षित।",
    chatGreeting: "नमस्ते! मैं NIELIT सहायक हूँ। आप मुझसे CCC या O Level के बारे में पूछ सकते हैं।",
    chatPlaceholder: "अपना प्रश्न टाइप करें...",
    chatPowered: "Rasa AI द्वारा संचालित",
    chatWithUs: "हमसे बात करें",
    benefits: {
      ccc: [
        "कई राज्य और केंद्र सरकार की क्लर्क/पटवारी नौकरियों के लिए अनिवार्य।",
        "MS Office, इंटरनेट, डिजिटल फाइनेंस की मूल बातें सीखें।",
        "कोई न्यूनतम शैक्षणिक योग्यता आवश्यक नहीं।",
        "परीक्षा हर महीने ऑनलाइन आयोजित की जाती है।"
      ],
      olevel: [
        "कंप्यूटर में फाउंडेशन लेवल डिप्लोमा के समकक्ष।",
        "Python, वेब डिज़ाइन, IoT और IT टूल्स सीखें।",
        "योग्यता: 10+2 या ITI प्रमाणपत्र।",
        "प्रोग्रामर असिस्टेंट और वेब डिज़ाइनर की भूमिकाओं के अवसर।"
      ]
    }
  }
};

// --- Global Styles ---
const styles = `
  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .chat-widget-enter {
    animation: slideUp 0.3s ease-out forwards;
  }
  .service-card {
    background-color: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    transition: transform 0.2s;
  }
  .service-card:hover {
    transform: translateY(-5px);
  }
`;

// --- CHATBOT COMPONENT ---
const Chatbot = ({ langData }) => {
  const [messages, setMessages] = useState([
    { text: langData.chatGreeting, isBot: true }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const endRef = useRef(null);

  // Reset greeting when language changes
  useEffect(() => {
    setMessages(prev => {
        // Only reset if the chat is empty or has default greeting to avoid wiping conversation history on toggle
        if(prev.length === 1 && prev[0].isBot) return [{ text: langData.chatGreeting, isBot: true }];
        return prev;
    });
  }, [langData]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, isOpen]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input;
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput("");
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:3001/api/chat', {
        message: userMsg,
        sender: "user-" + Date.now()
      });

      setLoading(false);
      const data = res.data;

      if (data && data.length > 0) {
        data.forEach(msg => {
          setMessages(prev => [...prev, { 
            text: msg.text, 
            image: msg.image, 
            isBot: true 
          }]);
        });
      } else {
        setMessages(prev => [...prev, { text: "I didn't understand that.", isBot: true }]);
      }
    } catch (err) {
      setLoading(false);
      setMessages(prev => [...prev, { text: "⚠️ Server Error. Is Node running?", isBot: true }]);
    }
  };

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)} 
        className="bg-blue-700 hover:bg-blue-800 text-white p-4 rounded-full shadow-2xl transition-all transform hover:scale-110 flex items-center justify-center group"
      >
        <MessageSquare className="w-8 h-8" />
        <span className="absolute right-full mr-3 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          {langData.chatWithUs}
        </span>
      </button>
    );
  }

  return (
    <div className="bg-white w-full sm:w-96 h-[550px] rounded-2xl shadow-2xl flex flex-col border border-gray-200 overflow-hidden chat-widget-enter">
      <div className="bg-gradient-to-r from-blue-800 to-blue-600 p-4 flex justify-between items-center text-white shadow-md">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <MessageSquare size={20} />
          </div>
          <div>
            <h3 className="font-bold text-sm">NIELIT Assistant</h3>
            <span className="flex items-center text-xs text-blue-100">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-1 animate-pulse"></span>
              Online
            </span>
          </div>
        </div>
        <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition">
          <Minimize2 size={18} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
            {msg.isBot && (
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-2 flex-shrink-0">
                <span className="text-xs font-bold text-blue-600">AI</span>
              </div>
            )}
            <div className={`p-3 max-w-[80%] text-sm shadow-sm ${
              msg.isBot 
                ? 'bg-white border border-gray-200 text-gray-800 rounded-2xl rounded-tl-none' 
                : 'bg-blue-600 text-white rounded-2xl rounded-tr-none'
            }`}>
              {msg.image && <img src={msg.image} alt="response" className="mb-2 rounded-lg border" />}
              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start items-center space-x-2 pl-10">
            <div className="bg-gray-200 p-2 rounded-full animate-bounce delay-75"></div>
            <div className="bg-gray-200 p-2 rounded-full animate-bounce delay-150"></div>
            <div className="bg-gray-200 p-2 rounded-full animate-bounce delay-300"></div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="p-3 bg-white border-t border-gray-100">
        <form onSubmit={sendMessage} className="flex items-center bg-gray-100 rounded-full px-2 py-1 focus-within:ring-2 focus-within:ring-blue-500 focus-within:bg-white transition-all">
          <input 
            value={input} 
            onChange={e => setInput(e.target.value)} 
            className="flex-1 bg-transparent border-none outline-none text-sm px-3 py-3 text-gray-700 placeholder-gray-400" 
            placeholder={langData.chatPlaceholder} 
            autoFocus
          />
          <button 
            type="submit" 
            disabled={!input.trim()}
            className={`p-2 rounded-full transition-colors ${
              input.trim() ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md' : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Send size={18} />
          </button>
        </form>
        <div className="text-center mt-2">
          <p className="text-[10px] text-gray-400">{langData.chatPowered}</p>
        </div>
      </div>
    </div>
  );
};

// --- HELPER COMPONENTS ---
const CourseCard = ({ title, subtitle, duration, level, t, onClick }) => (
  <div onClick={onClick} className="service-card bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl hover:border-purple-300 transition-all duration-300 group cursor-pointer relative overflow-hidden">
    <div className="absolute top-0 right-0 w-24 h-24 bg-purple-100 rounded-bl-full -mr-10 -mt-10 transition-all group-hover:bg-purple-200"></div>
    <h3 className="text-3xl font-bold text-purple-900 mb-2 relative z-10">{title}</h3>
    <p className="text-sm text-purple-600 mb-4 font-medium uppercase tracking-wider">{subtitle}</p>
    <div className="space-y-2">
      <div className="inline-block bg-purple-100 text-purple-800 text-xs px-3 py-1 rounded-full font-semibold">
        {duration}
      </div>
      {level && <p className="text-xs text-gray-500 mt-2">{t.level}: {level}</p>}
    </div>
  </div>
);

const BenefitItem = ({ text }) => (
  <div className="flex items-start space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors">
    <span className="text-blue-500 mt-1">✔</span>
    <p className="text-sm text-gray-700 leading-relaxed">{text}</p>
  </div>
);

const EligibilityItem = ({ course, requirement }) => (
  <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg shadow-sm border border-blue-200 hover:shadow-md transition-shadow">
    <span className="font-semibold text-blue-800">{course}:</span>
    <span className="ml-2 text-gray-700">{requirement}</span>
  </div>
);

const ContactCard = ({ title, children }) => (
  <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-600 hover:shadow-lg transition-shadow">
    <h4 className="text-lg font-bold text-gray-800 mb-3">{title}</h4>
    <div className="space-y-2 text-sm text-gray-600">
      {children}
    </div>
  </div>
);

// --- MAIN APP ---
function App() {
  const [lang, setLang] = useState('en');
  const [currentView, setCurrentView] = useState('home'); // 'home', 'ccc', 'olevel', etc.
  const t = translations[lang];

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'hi' : 'en');
  };

  const handleNavigate = (page) => {
    setCurrentView(page);
    window.scrollTo(0, 0); // Scroll to top on navigation
  };

  // Render the correct page based on state
  const renderContent = () => {
    switch (currentView) {
      case 'ccc': return <CCCPage onNavigate={handleNavigate} />;
      case 'olevel': return <OLevelPage onNavigate={handleNavigate} />;
      case 'web-design': return <WebDesigning onNavigate={handleNavigate} />;
      case 'web-dev': return <WebDevelopment onNavigate={handleNavigate} />;
      case 'python': return <PythonProgramming onNavigate={handleNavigate} />;
      case 'ml': return <MachineLearning onNavigate={handleNavigate} />;
      case 'iot': return <IoTArduino onNavigate={handleNavigate} />;
      case 'automation': return <IndustrialAutomation onNavigate={handleNavigate} />;
      case 'accounting': return <FinancialAccounting onNavigate={handleNavigate} />;
      default: return (
        // DEFAULT HOME PAGE CONTENT
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
          <style>{styles}</style>

          {/* Header */}
          <header className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 border-b sticky top-0 z-40 shadow-lg">
            <div className="container mx-auto px-4 py-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <div className="flex items-center">
                    {/* Using NielitLogo component */}
                    <NielitLogo className="h-12 w-auto bg-white rounded p-1" />
                  </div>
                  <div className="border-l border-blue-300 h-12 mx-4 hidden sm:block"></div>
                  <div className="flex flex-col">
                    <h1 className="text-sm md:text-lg font-semibold">
                      <div className="text-white">राष्ट्रीय इलेक्ट्रॉनिकी एवं सूचना प्रौद्योगिकी संस्थान, हरिद्वार</div>
                      <div className="text-blue-100">National Institute of Electronics & Information Technology, Haridwar</div>
                    </h1>
                  </div>
                </div>

                {/* Right Side: Language Toggle & Ministry Info */}
                <div className="flex items-center space-x-6">
                  
                  {/* Language Toggle Button */}
                  <button 
                    onClick={toggleLang}
                    className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-full transition-all border border-white/40 shadow-sm"
                  >
                    <Languages size={18} />
                    <span className="text-sm font-medium">{lang === 'en' ? 'हिंदी' : 'English'}</span>
                  </button>

                  <div className="hidden md:block text-right">
                    <div className="text-sm font-semibold text-white">{t.ministry}</div>
                    <div className="text-sm text-blue-100">{t.govt}</div>
                  </div>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="h-14 hidden md:block" />
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="container mx-auto px-4 py-8">
            
            {/* Intro Banner */}
            <div className="bg-white rounded-xl shadow-xl p-6 mb-8 border border-blue-200">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white px-6 py-4 rounded-t-xl -mt-6 -mx-6 mb-6 shadow-lg">
                <h2 className="text-2xl font-bold">NIELIT Haridwar – CCC & O Level</h2>
              </div>
              
              <div className="text-center text-gray-800 mb-8 space-y-2">
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">{t.bannerTitle}</h2>
                <p className="text-lg text-gray-600 mb-6">{t.bannerDesc}</p>
              </div>

              {/* Course Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <CourseCard 
                  title={t.cccTitle}
                  subtitle={t.cccSubtitle}
                  duration={`80 Hours (2 Months)`}
                  level="NSQF Level-2"
                  t={t}
                  onClick={() => handleNavigate('ccc')}
                />
                <CourseCard 
                  title={t.olevelTitle}
                  subtitle={t.olevelSubtitle}
                  duration={`1 Year (2 Semesters)`}
                  level="NSQF Level-4"
                  t={t}
                  onClick={() => handleNavigate('olevel')}
                />
              </div>

              {/* Other Courses Grid */}
              <div className="mt-12">
                <h3 className="text-xl font-bold text-gray-800 mb-6 border-b pb-2">Certificate Courses</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <CourseCard title="Web Designing" subtitle="HTML, CSS, JS" duration="4-6 Weeks" t={t} onClick={() => handleNavigate('web-design')} />
                  <CourseCard title="Web Development" subtitle="PHP, MySQL" duration="4-6 Weeks" t={t} onClick={() => handleNavigate('web-dev')} />
                  <CourseCard title="Python Programming" subtitle="Core Python" duration="4-6 Weeks" t={t} onClick={() => handleNavigate('python')} />
                  <CourseCard title="Machine Learning" subtitle="ML with Python" duration="4-6 Weeks" t={t} onClick={() => handleNavigate('ml')} />
                  <CourseCard title="IoT with Arduino" subtitle="Sensors & Cloud" duration="4-6 Weeks" t={t} onClick={() => handleNavigate('iot')} />
                  <CourseCard title="Industrial Automation" subtitle="PLC & SCADA" duration="8 Weeks" t={t} onClick={() => handleNavigate('automation')} />
                  <CourseCard title="Financial Accounting" subtitle="Tally Prime" duration="4 Weeks" t={t} onClick={() => handleNavigate('accounting')} />
                </div>
              </div>

              {/* Course Overview */}
              <div className="mt-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <span className="w-8 h-1 bg-blue-600 mr-3 rounded-full"></span>
                      {t.whyCCC}
                    </h3>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2">
                      {t.benefits.ccc.map((item, i) => <BenefitItem key={i} text={item} />)}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                      <span className="w-8 h-1 bg-purple-600 mr-3 rounded-full"></span>
                      {t.whyOLevel}
                    </h3>
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2">
                      {t.benefits.olevel.map((item, i) => <BenefitItem key={i} text={item} />)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Admission Process */}
              <div className="bg-blue-50 rounded-2xl p-8 mb-12 border border-blue-100">
                <h3 className="text-2xl font-bold text-blue-900 mb-6 text-center">{t.admissionTitle}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white p-5 rounded-lg shadow-sm">
                    <h4 className="font-bold text-blue-700 mb-2">💻 {t.onlineMode}</h4>
                    <p className="text-sm text-gray-600">{t.onlineDesc}</p>
                  </div>
                  <div className="bg-white p-5 rounded-lg shadow-sm">
                    <h4 className="font-bold text-blue-700 mb-2">🏢 {t.offlineMode}</h4>
                    <p className="text-sm text-gray-600">{t.offlineDesc}</p>
                  </div>
                </div>
              </div>

              {/* Limited Seats Banner */}
              <div className="mt-8 bg-gradient-to-r from-blue-600 to-blue-800 text-white text-center py-4 rounded-xl shadow-lg">
                <h3 className="text-2xl font-bold">{t.seatsBanner}</h3>
              </div>

              {/* Contact Section */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                <ContactCard title={`📍 ${t.haridwar}:`}>
                  <p className="font-medium">NIELIT Haridwar</p>
                  <p>2nd Floor, Government Polytechnic Building,</p>
                  <p>Near Pentagon Mall, Plot No. 6C, Sector-11, SIDCUL,</p>
                  <p>Haridwar, Uttarakhand-249403</p>
                  <p className="mt-2 text-blue-700 font-semibold">Mobile: 9368349990</p>
                  <p className="text-blue-700">E-mail: haridwar@nielit.gov.in</p>
                </ContactCard>
                <ContactCard title={`📍 ${t.dehradun}:`}>
                  <p className="font-medium">NIELIT Dehradun Study Centre</p>
                  <p>2nd Floor, Engineer's Bhawan,</p>
                  <p>Near ISBT Dehradun, Uttarakhand-248002</p>
                  <p className="mt-2 text-blue-700 font-semibold">Phone: 0135-2977382, 7302600222</p>
                </ContactCard>
              </div>
            </div>

            {/* 4. Chatbot Widget (Pass lang data to bot) */}
            <div className="fixed bottom-6 right-6 z-50">
              <Chatbot langData={t} />
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-gray-800 text-gray-400 py-6 text-center text-sm">
            <p>{t.footer}</p>
          </footer>
        </div>
      );
    }
  };

  return (
    <div>
      {renderContent()}
    </div>
  );
}

export default App;