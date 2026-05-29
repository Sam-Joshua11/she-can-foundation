import { Link } from 'react-router';
import { Heart, Mail, Phone, MapPin, Instagram, Linkedin, ArrowUp } from 'lucide-react';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 dark:bg-black text-white py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid md:grid-cols-4 gap-12 mb-12">

          {/* Logo & About */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>

              <span className="font-bold text-xl">
                She Can Foundation
              </span>
            </div>

            <p className="text-gray-400 leading-relaxed">
              Empowering underprivileged women through education,
              training, healthcare awareness, and equal opportunities
              for a brighter future.
            </p>

            {/* Social Media */}
            <div className="flex gap-3 pt-4">

              {/* Instagram */}
              <a
                href="https://www.instagram.com/shecanfoundation.ngo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/shecanfoundation"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-lg">
              Quick Links
            </h4>

            <ul className="space-y-3 text-gray-400">
              <li>
                <Link
                  to="/"
                  className="hover:text-purple-400 transition-colors"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="hover:text-purple-400 transition-colors"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/programs"
                  className="hover:text-purple-400 transition-colors"
                >
                  Programs
                </Link>
              </li>

              <li>
                <Link
                  to="/volunteer"
                  className="hover:text-purple-400 transition-colors"
                >
                  Volunteer
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-purple-400 transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-bold mb-4 text-lg">
              Our Programs
            </h4>

            <ul className="space-y-3 text-gray-400">
              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Education & Scholarships
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Leadership Training
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Skill Development
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Mental Wellness
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-purple-400 transition-colors">
                  Community Support
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold mb-4 text-lg">
              Contact Info
            </h4>

            <div className="space-y-4 text-gray-400">

              {/* Founder */}
              <div>
                <p className="text-white font-semibold">
                  REETA MISHRA
                </p>

                <p className="text-sm text-gray-400">
                  Founder & President
                </p>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />

                <span>
                  Supporting Women Across India
                </span>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-purple-400" />

                <a
                  href="mailto:president@shecanfoundation.org"
                  className="hover:text-purple-400 transition-colors break-all"
                >
                  president@shecanfoundation.org
                </a>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-purple-400" />

                <a
                  href="tel:+918283841830"
                  className="hover:text-purple-400 transition-colors"
                >
                  +91 8283841830
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-gray-400 text-center md:text-left">
            &copy; 2026 She Can Foundation. All rights reserved.
            Designed & Developed by Sam Joshua © 2026
          </p>

          {/* Scroll Top Button */}
          <button
            onClick={scrollToTop}
            className="p-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>

        </div>
      </div>
    </footer>
  );
}