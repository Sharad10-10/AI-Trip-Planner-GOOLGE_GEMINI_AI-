import React, { useEffect, useState } from 'react'
import LandingPic from '/public/landingImage.png'
import { Button } from '../ui/button'
import { CiShare1 } from "react-icons/ci";
import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';

const TripInfoSection = ({trip}) => {
    console.log(trip)
    console.log(trip?.tripData?.travelPlan?.location)

   

    const [photoUrl, setPhotoUrl] = useState();

    useEffect(()=> {
      trip&&getPlacePhoto();
    },[trip])

    const getPlacePhoto = async()=> {
      const data = {
        textQuery: trip?.tripData?.travelPlan?.location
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
    <div className=''>
        <img className='h-[500px] object-cover w-full rounded-sm bg-black' src={photoUrl?photoUrl : LandingPic} alt='image'/>
       <div className='flex justify-between items-center' >
          <div className='flex gap-8 py-4'>
            <h2 className='font-bold text-2xl'>{trip?.tripData?.travelPlan?.location}</h2>
            <div className='flex gap-4 mt-1'>
                <h2 className='text-sm md:text-md bg-gray-200 text-gray-600 px-2 p-1 rounded-full '> 📅 {trip?.userSelection?.No_of_days} days</h2>
                <h2 className='text-sm md:text-md bg-gray-200 px-2 p-1  text-gray-600 rounded-full first-letter:uppercase'>{trip?.userSelection?.Budget}</h2>
                <h2 className='text-sm md:text-md bg-gray-200 px-2 p-1  text-gray-600 rounded-full'>{trip?.userSelection?.Type}</h2>
            </div>
          </div>
          <Button className='cursor-pointer'><CiShare1 />Share</Button>

       </div>
    </div>
  )
}

export default TripInfoSection