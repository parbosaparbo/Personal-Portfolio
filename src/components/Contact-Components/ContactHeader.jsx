import React from 'react'
import { motion } from 'framer-motion'

const ContactHeader = () => {
  return (
    <motion.div className='py-5'>
       <h2 className=" md:text-5xl text-center py-3">
          Let's Build Something <span className="text-cyan-400">Big.</span>{" "}
        </h2>
        <h2 className="text-center text-xl">
          Have a project in mind? Let's talk.
        </h2>
    </motion.div>
  )
}

export default ContactHeader
