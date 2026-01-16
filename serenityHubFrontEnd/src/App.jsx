import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar.jsx';
import HeroSection from './Components/HeroSection.jsx';
import Footer from './Components/Footer.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import About from './pages/About.jsx';
import Services from './pages/Services.jsx';
import Dashboard from './Components/Dashboard.jsx';
import MoodTracker from './pages/MoodTracker.jsx';
import CommunityForum from './pages/CommunityForum.jsx';
import TherapistAppointments from './pages/TherapistAppointments.jsx';
import Resources from './pages/Resources.jsx';
import Chatbot from './pages/Chatbot.jsx';

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<HeroSection />} />
        <Route path = "/register" element = {<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/aboutUs" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/dashboard" element={<Dashboard />}/>
        <Route path="/moodTracker" element={<MoodTracker />}/>
        <Route path="/community" element={<CommunityForum />}/>
        <Route path="/appointments" element={<TherapistAppointments />}/>
        <Route path="/resources" element={<Resources />}/>
        <Route path="/chatBot" element={<Chatbot />}/>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
