import React from 'react'
import { Button } from '../ui/button'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className='flex flex-col text-center items-center mx-42 mt-12'>
        <h1 className='font-extrabold text-[48px]'><span className='text-[#F56551]'>Discover Your Next Adventure with AI:</span> Personalized Itineraries at Your Fingertips</h1>
        <p className='mt-10 text-xl text-gray-500'>Your personal trip planner and travel curator, creating custom itineraries tailored to your interests and budget.</p>
        <Link  to={'/createTrip'}>
            <Button className= 'mt-10 cursor-pointer' >Get Started, It's Free</Button>
        </Link>

        <img className='my-8 h-[520px] w-[1024px] rounded-md' src="public/landingImage.png" alt="landing image" title='image'/>
    </div>
  )
}

export default Hero