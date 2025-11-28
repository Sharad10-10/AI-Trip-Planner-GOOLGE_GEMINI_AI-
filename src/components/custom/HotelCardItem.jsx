import React from 'react'
import LandingPic from '/public/landingImage.png'
import { data, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { PHOTO_REF_URL, GetPlaceDetails } from '@/service/GlobalApi'


const HotelCardItem = ({ hotel }) => {

   const [photoUrl, setPhotoUrl] = useState();
  
      useEffect(()=> {
        hotel && getPlacePhoto();
      },[hotel])
  
      const getPlacePhoto = async()=> {
        const data = {
          textQuery: hotel?.hotelName
        }
        const result = await GetPlaceDetails(data).then((res)=> {
          console.log(res.data)
          console.log(res.data.places[0].photos[2].name)
          const photo_URL = PHOTO_REF_URL.replace('{NAME}',res.data.places[0].photos[0].name)
          console.log(photo_URL)
          setPhotoUrl(photo_URL)
        })
      }


  return (
    <div>
         <Link to={`https://www.google.com/maps/search/?api=1&query=${hotel?.hotelAddress + hotel?.hotelName}`} target='_blank'>
                    <div className='cursor-pointer hover:scale-105 transition-all'>
                        <img src={photoUrl || LandingPic} alt="Hotel pic" className='bg-black rounded-lg h-40 w-60 object-cover'/>
                        <div className='my-2 flex flex-col gap-1'>
                            <h2 className='font-medium'>{hotel?.hotelName }</h2>
                            <h2 className='text-sm text-gray-500 w-full'>📍 {hotel?.address }</h2>
                            <h2 className='text-sm font-bold text-gray-500'>💵 {hotel?.pricePerNight }</h2>
                            <h2 className='text-sm font-bold text-gray-500'>⭐ {hotel?.rating }</h2>

                        </div>
                    </div>
                </Link>
    </div>
  )
}

export default HotelCardItem