import {
  ShieldCheck,
  FileSearch,
  Lock,
  Fingerprint,
  Database,
  Network,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo and Tagline */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Forensure</h2>
            <p className="text-gray-300 text-sm">
              Revolutionizing digital forensics with blockchain-powered evidence
              management.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-200">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { name: "Dashboard", path: "/dashboard" },
                { name: "Cases", path: "/cases" },
                { name: "Evidence", path: "/evidence" },
                { name: "About Us", path: "/about" },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-200">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Email: support@forensure.com</li>
              <li>Phone: +1 (555) 123-4567</li>
              <li>Address: 123 Blockchain Ave, Tech City</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-200">Connect</h3>
            <div className="flex space-x-4">
              {[
                { icon: <i className="fab fa-twitter" />, link: "#" },
                { icon: <i className="fab fa-linkedin" />, link: "#" },
                { icon: <i className="fab fa-github" />, link: "#" },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className="text-gray-400 hover:text-white text-2xl transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Forensure. All Rights Reserved.
            <span className="block mt-2 text-xs text-gray-600">
              Secured by Blockchain Technology
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

const Home = () => {
  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <div className="container mx-auto px-4 py-16">
          {/* Hero Section */}
          <div className="text-center mb-16 pt-[100px]">
            <h1 className="text-5xl font-bold mb-6 text-gray-800 dark:text-white transition-colors">
              Forensure
              <span className="block text-xl font-medium text-blue-600 dark:text-blue-400 mt-2">
                Secure Data Provenance Tracking
              </span>
            </h1>
            <p className="max-w-2xl mx-auto text-gray-600 dark:text-gray-300 text-lg mb-8">
              Revolutionizing digital forensics with blockchain-powered evidence
              management, ensuring integrity, traceability, and unassailable
              chain of custody.
            </p>
            <div className="flex justify-center space-x-4">
              <Link
                to="/mainpage"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-md transition-colors dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                Start Investigation
              </Link>
              <Link
                to="/mainpage"
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-lg shadow-md transition-colors dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <ShieldCheck className="w-12 h-12 text-blue-600 dark:text-blue-400" />
                ),
                title: "Immutable Evidence",
                description:
                  "Blockchain-secured evidence preservation with cryptographic verification.",
              },
              {
                icon: (
                  <Fingerprint className="w-12 h-12 text-green-600 dark:text-green-400" />
                ),
                title: "Forensic Integrity",
                description:
                  "Comprehensive tracking of evidence origin and chain of custody.",
              },
              {
                icon: (
                  <Lock className="w-12 h-12 text-purple-600 dark:text-purple-400" />
                ),
                title: "Advanced Encryption",
                description:
                  "Military-grade encryption protecting sensitive investigative data.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-xl transition-all group"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          {/* Additional Info Section */}
          <div className="mt-16 bg-gray-100 dark:bg-gray-800 rounded-xl p-8 shadow-md">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">
                  How Forensure Works
                </h2>
                <ul className="space-y-4">
                  {[
                    {
                      icon: (
                        <FileSearch className="w-6 h-6 text-blue-600 dark:text-blue-400 mr-3" />
                      ),
                      text: "Capture and catalog digital evidence with cryptographic signatures",
                    },
                    {
                      icon: (
                        <Network className="w-6 h-6 text-green-600 dark:text-green-400 mr-3" />
                      ),
                      text: "Distributed verification by multiple forensic auditors",
                    },
                    {
                      icon: (
                        <Database className="w-6 h-6 text-purple-600 dark:text-purple-400 mr-3" />
                      ),
                      text: "Permanent, tamper-proof record of investigative processes",
                    },
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center text-gray-700 dark:text-gray-300"
                    >
                      {item.icon}
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-blue-50 dark:bg-gray-700 rounded-xl p-6 border-2 border-blue-100 dark:border-gray-600">
                <h3 className="text-xl font-semibold mb-4 text-blue-800 dark:text-blue-300">
                  Blockchain Guarantee
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Every piece of evidence is timestamped, encrypted, and
                  distributed across our secure blockchain network, ensuring
                  absolute traceability and preventing any unauthorized
                  modifications.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Home;
