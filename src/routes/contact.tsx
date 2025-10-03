// src/pages/Contact.tsx
import { Facebook, Twitter, Instagram, Linkedin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-lg w-full bg-white p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Contact <span className="text-blue-600">Us</span>
        </h1>

        {/* Phone */}
        <div className="flex items-center justify-center space-x-2 mb-6 text-gray-600">
          <Phone className="w-5 h-5 text-blue-500" />
          <span className="font-medium">Aniket Jain • 7247213350</span>
        </div>

        {/* Social Links */}
        <ul className="space-y-3">
          <li>
            <a
              href="https://www.facebook.com/share/1BbYhDNrFF/"
              target="_blank"
              className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-400 transition"
            >
              <Facebook className="w-5 h-5 text-blue-600" />
              <span className="text-gray-700 font-medium">Facebook</span>
            </a>
          </li>
          <li>
            <a
              href="https://x.com/AniketJ50160272"
              target="_blank"
              className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-gray-100 hover:border-gray-400 transition"
            >
              <Twitter className="w-5 h-5 text-blue-400" />
              <span className="text-gray-700 font-medium">Twitter</span>
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/aniket_jain_15"
              target="_blank"
              className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-pink-50 hover:border-pink-400 transition"
            >
              <Instagram className="w-5 h-5 text-pink-500" />
              <span className="text-gray-700 font-medium">Instagram</span>
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/aniket-jain-1a5450257"
              target="_blank"
              className="flex items-center space-x-3 p-3 rounded-lg border border-gray-200 hover:bg-blue-50 hover:border-blue-500 transition"
            >
              <Linkedin className="w-5 h-5 text-blue-700" />
              <span className="text-gray-700 font-medium">LinkedIn</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Contact;
