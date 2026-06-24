import React from "react";
import image from "./assets/image.jpeg";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="bg-black min-h-screen text-white p-10">

      <div className="flex justify-between items-center">


        {/* Left side animation */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <h1 className="text-5xl font-bold">
            FULL STACK DEVELOPER <br />

            <span className="text-emerald-500">
              AND AI/ML Enthusiast
            </span>
  
          </h1>

       
        </motion.div>



        {/* Image animation */}
        <motion.img
          src={image}
          alt="profile"

          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}

          transition={{
            duration: 0.8,
            type: "spring"
          }}

          whileHover={{
            scale: 1.1,
            rotate: 3
          }}

          className="w-80 rounded-full border-4 border-emerald-500 shadow-lg shadow-emerald-500/50"

        />
 
      </div>




      {/* About animation */}
      <motion.div

        initial={{
          opacity: 0,
          y: 80
        }}

        whileInView={{
          opacity: 1,
          y: 0
        }}

        transition={{
          duration: 0.8
        }}

        viewport={{
          once:true
        }}

        className="mt-16"

      >
<motion.div
  initial={{
    y: 100,
    opacity: 0
  }}
  animate={{
    y: 0,
    opacity: 1
  }}
>
  About Me
</motion.div>


        <p className="text-gray-300 text-lg leading-8 max-w-3xl">

          Hi, I'm Tanish, a Computer Science student passionate about building scalable and user-focused applications.

          I enjoy turning ideas into real-world products using modern technologies.
          I work with JavaScript, React, Node.js, databases, and I'm continuously exploring AI integration and backend development.

          Along with development, I focus on strengthening my problem-solving skills through Data Structures and Algorithms.

        </p>


      </motion.div>


    </div>
  );
};

export default Home;