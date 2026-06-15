import React from "react";

const Contact = () => {
  return (
    <div className="bg-black min-h-screen flex justify-center items-center p-10">

      <div className="border-2 border-emerald-500 rounded-xl p-8 w-full max-w-lg">

        <h1 className="text-3xl font-bold text-emerald-500 mb-6 text-center">
          Contact Me
        </h1>


        <form className="flex flex-col gap-5">

          <input
            type="text"
            placeholder="Your Name"
            className="bg-black border border-emerald-500 
            text-white p-3 rounded-lg outline-none 
            focus:ring-2 focus:ring-emerald-500"
          />


          <input
            type="email"
            placeholder="Your Email"
            className="bg-black border border-emerald-500 
            text-white p-3 rounded-lg outline-none 
            focus:ring-2 focus:ring-emerald-500"
          />


          <textarea
            placeholder="Your Message"
            rows="5"
            className="bg-black border border-emerald-500 
            text-white p-3 rounded-lg outline-none 
            focus:ring-2 focus:ring-emerald-500"
          ></textarea>


          <button
            className="bg-emerald-500 text-black 
            font-bold py-3 rounded-lg 
            hover:bg-emerald-400 transition"
          >
            Send Message
          </button>


        </form>

      </div>

    </div>
  );
};

export default Contact;