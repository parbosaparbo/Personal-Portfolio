import React from 'react'
import { motion } from 'framer-motion'

const ProjectsCard = ({title, description, image}) => {
  return (
    <motion.div className='bg-gray-600 rounded-md p-4 hover-project'>
        <img
        src={image}
        alt={title}
        className=" h-40 w-full rounded-t-md "
         />
         <motion.div>
            <h2 className='text-white'>{title}</h2>
            <p className='text-white'>{description}</p>
         </motion.div>
    </motion.div>
  )
}

export default ProjectsCard
