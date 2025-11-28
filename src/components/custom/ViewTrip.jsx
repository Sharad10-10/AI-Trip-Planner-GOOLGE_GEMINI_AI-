import { getDoc, doc } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { db } from '@/service/firebaseConfig'
import { useParams } from 'react-router-dom'
import TripInfoSection from './TripInfoSection'
import Hotels from './Hotels'
import PlacesToVisit from './PlacesToVisit'
import Footer from './Footer'

const ViewTrip = () => {

    const {tripId} = useParams()
    const [trip, setTrip] = useState([]);

    const getTripData = async()=> {
        const docRef = doc(db, 'AiTrips', tripId)
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
            setTrip(docSnap.data());
            
        }
        else {
            console.log('Error Retrieving data...')
        }
    }

    
    useEffect(()=> {
        tripId&& getTripData()
    }, [tripId])

  return (
    <div className='p-10 md:px-20 lg:px-44 xl:px-56'>
        {<TripInfoSection trip={trip}/>}
        {<Hotels trip = {trip}/>}
        {<PlacesToVisit trip = {trip}/>}
        {<Footer trip= {trip}/>}
    </div>
  )
}

export default ViewTrip