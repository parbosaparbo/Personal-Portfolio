import React from 'react'
import { motion } from 'framer-motion'
import { Copyright } from 'lucide-react'
const Footer = () => {
  return (
    <motion.div className='py-5 bg-gray-800 border-t-2 border-gray-300'>
        <h2 className='text-center text-white'>&copy; 2026 DeshringParbo. Build with ❤️</h2>
    </motion.div>
  )
}

export default Footer
