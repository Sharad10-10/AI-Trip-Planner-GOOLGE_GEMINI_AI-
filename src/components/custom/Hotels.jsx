import React from 'react'
import LandingPic from '/public/landingImage.png'
import { Link } from 'react-router-dom'
import HotelCardItem from './HotelCardItem'

const Hotels = ({trip}) => {
  return (
    <div>
        <h2 className='font-bold text-xl mt-6'>Hotel Recommendation</h2>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 mt-4'>
            {trip?.tripData?.travelPlan?.hotels?.map((hotel, index)=> {
                
                console.log(hotel)
               return (
                <HotelCardItem hotel={hotel} />
               )
               
            })}
        </div>
    </div>
  )
}

export default Hotels