import React from 'react'

const Button = (props) => {
  return (
    <div className='border-cyan-300/40 border-2 rounded-md p-2'>
      <a href="#contact" className="glow-border md:px-6 md:py-3 rounded-lg font-display text-sm">
              {props.name}
            </a>
    </div>
  )
}

export default Button
