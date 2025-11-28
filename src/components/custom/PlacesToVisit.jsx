import React from 'react'
import PlaceCardItem from './PlaceCardItem'


const PlacesToVisit = ({trip}) => {
  return (
    <div className='mt-5'>
        <h2 className='font-bold text-2xl'>Places to visit</h2>
        <div  className='grid md:grid-cols-2 gap-8 mt-5'>
            {trip?.tripData?.travelPlan?.itinerary?.map((travelData, index)=> {
                console.log(travelData)
                return (
                    <>
                        { <div>
                            <h2 className='font-bold text-lg'>{travelData.day}</h2>
                                {travelData?.plan?.map((placesData)=> {
                                    return (
                                        <>
                                            <div className='my-4'> 
                                                <h2 className='text-sm font-semibold text-orange-600'>⌛ {placesData.travelTime}</h2>
                                                <PlaceCardItem placesData = {placesData}/>
                                            </div>
                                        </>
                                    )
                                })}
                            
                        </div>}
                    </> 
                )
            })}
        </div>
    
    </div>
  )
}

export default PlacesToVisit