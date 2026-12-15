import React from 'react'
import { FaStar } from 'react-icons/fa'

const Banner = () => {
  return (
    <div className='Banner-container' style={{backgroundColor:"#263d30",padding:"20px"}}>
      <h2 style={{color:'#ffffff'}}>America’s Most Trusted Source for Mimosa Root Bark & Premium MHRB</h2>
        <FaStar color="gold" size={24} />   
        <FaStar color="gold" size={24} /> 
        <FaStar color="gold" size={24} /> 
        <FaStar color="gold" size={24} /> 
        <FaStar color="gold" size={24} /> 
        <h3 style={{color:'#ffffff'}}>Rated 4.8/5 | 4k+ Happy Customers</h3>
    </div>
  )
}

export default Banner
