import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-black sticky top-0 p-4 z-50">
      
      {/* Navbar */}
      <div className="flex justify-between items-center">
        
        <h1 className="text-emerald-500 text-3xl font-bold">
          Tanish.dev
        </h1>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-white text-3xl"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Sidebar */}
      {isOpen && (
        <motion.div
          initial={{ x: 200 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed top-0 right-0 h-screen w-64 bg-black border-l border-emerald-500 shadow-lg"
        >
          
          <div className="flex justify-end p-4">
            <button
              onClick={() => setIsOpen(false)}
              className="text-white text-2xl"
            >
              <FaTimes />
            </button>
          </div>

          <ul className="flex flex-col gap-8 p-8 text-white text-xl">
            
            <li>
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="hover:text-emerald-500"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="/projects"
                onClick={() => setIsOpen(false)}
                className="hover:text-emerald-500"
              >
                Projects
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="hover:text-emerald-500"
              >
                Contact
              </Link>
            </li>

          </ul>

        </motion.div>
      )}
    </div>
  );
};

export default Navbar;