// src/pages/About.tsx
import { UserRound, Sparkles } from "lucide-react";

const About = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="max-w-2xl bg-white p-10 rounded-2xl shadow-lg">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          About <span className="text-indigo-600">Us</span>
        </h1>

        {/* Profile Info */}
        <div className="flex items-center justify-center space-x-3 mb-6 text-gray-700">
          <UserRound className="w-6 h-6 text-indigo-500" />
          <span className="font-semibold">Aniket Jain</span>
        </div>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed text-center mb-6">
          We are committed to helping you unlock your full potential with{" "}
          <span className="font-semibold text-indigo-600">AI-powered tools</span>.  
          Our platform provides practical resources, guidance, and support to
          improve your <span className="font-semibold text-purple-600">interview skills</span> 
          and boost your chances of success.
        </p>

        {/* Mission Highlight */}
        <div className="flex items-center justify-center space-x-2 bg-indigo-50 p-4 rounded-xl shadow-sm">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <span className="text-indigo-700 font-medium">
            Empowering you to achieve career success 🚀
          </span>
        </div>
      </div>
    </div>
  );
};

export default About;
