import React from "react";
import { motion } from "framer-motion";
const MessageCard = () => {
  return (
    <motion.div className=" p-5 py-10 relative  ">
      <form action="Subit" className="">
        <label for="name">
          Name<span className="text-red-500">*</span>
        </label>
        <br />
        <input
          className="bg-gray-900 w-full p-3 rounded-lg my-1 mb-5"
          type="text"
          id="name"
          placeholder="Your Name"
          required
        />
        <br />
        <label for="email">
          Email <span className="text-red-400">*</span>
        </label>
        <br />
        <input className="bg-gray-900 w-full p-3 rounded-lg my-1 mb-5" type="email" id="email" placeholder="xyz@gmail.com" required />
        <br />
        <label for="email">
          Message <span className="text-red-400">*</span>
        </label>
        <br />
        <textarea className="bg-gray-900 w-full p-3 rounded-lg my-1 max-h-30 mb-5 overflow-auto hide-scroll"
          type="email"
          id="email"
          placeholder="Tell me about your project....."
          required
        />
        <br />

        <button className="bg-purple-500 w-full rounded-lg py-2 hover:bg-purple-600 active:bg-purple-700">
          <h3 className="text-center">Send Message</h3>
        </button>
      </form>
    </motion.div>
  );
};

export default MessageCard;
