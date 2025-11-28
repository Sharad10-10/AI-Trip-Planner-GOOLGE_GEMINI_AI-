import React, { useEffect, useState } from 'react'
import LandingPic from '/public/landingImage.png'
import { FaMapMarked } from "react-icons/fa";
import { Button } from '../ui/button';
import { Link } from 'react-router-dom'
import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';


const PlaceCardItem = ({placesData}) => {


  const [photoUrl, setPhotoUrl] = useState();
  
      useEffect(()=> {
        placesData && getPlacePhoto();
      },[placesData])
  
      const getPlacePhoto = async()=> {
        const data = {
          textQuery: placesData?.placeName
        }
        const result = await GetPlaceDetails(data).then((res)=> {
          // console.log(res.data)
          // console.log(res.data.places[0].photos[2].name)
          const photo_URL = PHOTO_REF_URL.replace('{NAME}',res.data.places[0].photos[9].name)
          console.log(photo_URL)
          setPhotoUrl(photo_URL)
        })
      }

  return (
    <Link to={`https://www.google.com/maps/search/?api=1&query=${placesData.placeName}`} target='_blank'>
        <div className='border rounded-xl p-3 mt-5 flex gap-4 hover:scale-105 transition-all hover:shadow-md cursor-pointer'>
            
            <img src={photoUrl || LandingPic} alt="" className='w-[132px] h-[132px] rounded-xl object-cover bg-black' />

            <div>
                <h2 className='font-bold text-lg'>{placesData?.placeName}</h2>
                <p className='text-gray-600 text-sm mt-1'>{placesData?.details}</p>
                <p className='text-gray-600 text-sm'>Best time to visit: {placesData?.time}</p>
                <Button className='cursor-pointer mt-4'><FaMapMarked /></Button>
            </div>
        </div>
    </Link>
  )
}

export default PlaceCardItem