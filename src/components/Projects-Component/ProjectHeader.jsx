import React from 'react'
import { motion } from 'framer-motion'

const ProjectHeader = () => {
  return (
    <motion.div className='py-5'>
       <h2 className=" md:text-5xl text-white text-center py-3">
          Featured<span className="text-cyan-400 px-3">Projects</span>{" "}
        </h2>
        <h2 className="text-center text-white text-md px-3">
          A selection of system I've design and built.
        </h2>
    </motion.div>
  )
}

export default ProjectHeader
