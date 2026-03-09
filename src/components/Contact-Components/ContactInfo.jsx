import React from 'react'
import { Github, Linkedin, Mail } from "lucide-react";
import { motion } from 'framer-motion';

const ContactInfo = () => {
  return (
     <motion.div className="p-2 md:p-5 py-10 ">
            {/* gail card */}
            <motion.div className="flex gap-3 rounded-md bg-gray-800 hover-card my-5 p-2">
              <motion.div className="flex items-center bg-gray-900  p-3 rounded-md"> <Mail/> </motion.div>
              <motion.div className=' px-2 rounded-md overflow-hidden'>
                <h3 className='text-md'>Email</h3>
                <h3 className='text-sm'>deshringparbo1006@gmail.com</h3>
              </motion.div>
            </motion.div>

            {/* Linkedin card */}
            <motion.div className="flex gap-3 rounded-md bg-gray-800 my-10 p-2 hover-card overflow-hidden">
              <motion.div className="flex items-center bg-gray-900 p-3 rounded-md"> <Linkedin/> </motion.div>
              <motion.div>
                <motion.div>
                  <h3>Linkedin</h3>
                  <motion.a href='www.google.com'>linkedin.com/in/deshringparbo</motion.a>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* github card */}
            <motion.div className="flex gap-3 rounded-md hover-card bg-gray-800 my-5 p-2 overflow-hidden ">
              <motion.div className="flex items-center bg-gray-900 p-3 rounded-md "> <Github/> </motion.div>
              <motion.div>
                <motion.div>
                  <h3>Email</h3>
                  <motion.a href='www.google.com'>github.com/in/deshringdeshring</motion.a>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
  )
}

export default ContactInfo
