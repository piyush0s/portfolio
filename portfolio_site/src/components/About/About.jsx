import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/about_profile.svg'

const About = () => {
  return (
    <div className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={profile_img} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>
                    I am Piyush Sharma, a passionate and dedicated web developer with a knack for creating dynamic and user-friendly websites. With a strong foundation in HTML, CSS, and JavaScript, I specialize in building responsive and visually appealing web applications that provide seamless user experiences across all devices.
                    </p>
                    <p>
                    My journey in web development began during my college years, where I discovered my love for coding and design. Over the years, I have honed my skills through various projects, internships, and continuous learning. I am proficient in modern frameworks such as React and have experience working with backend technologies like Node.js and Express.
                    </p>
                </div>
                <div className="about-skills">
                    <div className="about-skill">
                        <p>Pyhton</p><hr style={{width:"50%"}}/>
                    </div>
                    <div className="about-skill">
                        <p>Javacript</p><hr style={{width:"70%"}}/>
                    </div>
                    <div className="about-skill">
                        <p>Excel,PowerBI</p><hr style={{width:"60%"}}/>
                    </div>
                    <div className="about-skill">
                        <p>Data analysis</p><hr style={{width:"50%"}}/>
                    </div>
                    
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>1</h1>
                <p>YEAR OF EXPERIENCE</p>
            </div>
            <div className="about-achievement">
                <h1>5+</h1>
                <p>MEGA PROJECTS</p>
            </div>
            <div className="about-achievement">
                <h1>10+</h1>
                <p>MINI PROJECTS</p>
            </div>
        </div>
    </div>
  )
}

export default About