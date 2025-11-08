import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'
const Hero = () => {
  return (
    <div className='hero'>
        <img src={profile_img} alt="" />
        <h1><span>I'm Piyush Sharma,</span><br /> developer and data analyst.</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quia, molestias earum aut quasi, ullam id dolores excepturi asperiores doloremque omnis tenetur cumque nisi veritatis voluptatum sapiente laborum error perferendis enim.</p>
        <div className="hero-action">
          <div className="hero-connect">
            Connect With Me 
          </div>
          <div className="hero-resume">
            My resume
          </div>
        </div>
    </div>
  )
}

export default Hero