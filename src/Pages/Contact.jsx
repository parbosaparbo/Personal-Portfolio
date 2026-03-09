import React from "react";
import { motion } from "framer-motion";

import ContactInfo from "../components/Contact-Components/ContactInfo";
import MessageCard from "../components/Contact-Components/MessageCard";
import ContactHeader from "../components/Contact-Components/ContactHeader";

const Contact = () => {
  return (
    <section
      id="contact"
      className="w-full py-20 bg-gray-950  text-white"
    >
      <motion.div className="p-5 lg:gap-30  md:px-15 lg:px-30 xl:px-50">
       {/* header contact */}
       <ContactHeader/>
        {/* contact inpormation */}
        <motion.div className="grid md:grid-cols-2  md::gap-10 ">
            <ContactInfo/>
            <MessageCard />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;
