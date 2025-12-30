import React from 'react'
import "./About.css"
import about_img from '../../assets/about.png';
import play_icon from '../../assets/play-icon.png';

const About = ({setplayState}) => {
  return (
    <div className='about'>
        <div className='about-left'>
            <img src={about_img} alt=""  className='about-img'/>
            <img src={play_icon} alt='' className='play-icon' onClick={()=>
            {setplayState(true)}}/>
        </div>
        <div className='about-right'>
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>Embrak on a transformative educational journey with our university comprehensive 
            educational programs. Our cuttings-edge curruculum is designed to empower students 
            with the knowledge ,skills and experiences needed to excel in the dynamic field of
            education.</p>
            <p>With a focus on innovation, hands-on learning, and personalized mentorship our
            program prepare aspiring education to make a meaningful impact in classrooms,school,
            and cummunities.</p>
            <p>Wither you aspire to become a teacher, administrator,counseler, or educational
            leader, our diverse range of programs offer the perfect pathway to achive your goals
            and unlock your full potentiol in shapping in future or education.</p>
        </div>
    </div>
  )
}

export default About