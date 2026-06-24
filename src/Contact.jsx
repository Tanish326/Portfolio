
import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
  import { motion } from "framer-motion";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_wvgxtcq",
        "template_4r75j0f",
        form.current,
        "Djo_ND3PpSocv3lp9"
      )
      .then(
        () => {
          alert("Message Sent Successfully!");
        },
        (error) => {
          console.log(error);
          alert("Failed to send message.");
        }
      );
  };
  return (
    <div className="bg-black min-h-screen flex justify-center items-center p-10">

      <div className="border-2 border-emerald-500 rounded-xl p-8 w-full max-w-lg">
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 1 }}
>
  <h1 className="text-3xl font-bold text-emerald-500">
    Contact Me
  </h1>
</motion.div>
<br />

        <form   ref={form}
  onSubmit={sendEmail}
        className="flex flex-col gap-5">

          <input
            type="text"
            name="user_name"
            placeholder="Your Name"
            className="bg-black border border-emerald-500 
            text-white p-3 rounded-lg outline-none 
            focus:ring-2 focus:ring-emerald-500"
          />


          <input
            type="email"
            name="user_email"
            placeholder="Your Email"
            className="bg-black border border-emerald-500 
            text-white p-3 rounded-lg outline-none 
            focus:ring-2 focus:ring-emerald-500"
          />


          <textarea
            placeholder="Your Message"
            rows="5"
             name="message"
            className="bg-black border border-emerald-500 
            text-white p-3 rounded-lg outline-none 
            focus:ring-2 focus:ring-emerald-500"
          ></textarea>


      <button
  type="submit"
  className="bg-emerald-500 text-black font-bold py-3 rounded-lg hover:bg-emerald-400 transition"
>
  Send Message
</button>


        </form>

      </div>

    </div>
  );
};

export default Contact;