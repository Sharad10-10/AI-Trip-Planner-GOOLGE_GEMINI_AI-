import React, { useEffect, useState } from 'react'
import ReactGoogleAutocomplete from 'react-google-autocomplete'
import { Input } from "@/components/ui/input"
import { AI_PROMPT, SelectBudgetOptions } from '@/constants/options'
import { SelectTravelList } from '@/constants/options'
import { Button } from '../ui/button'
import { toast } from 'react-toastify';
import { chatSession } from '@/service/AiModal'
import DialogBox from './DialogBox'
import axios from 'axios'
import { setDoc, doc ,addDoc, updateDoc, deleteDoc } from 'firebase/firestore'
import { db } from '@/service/firebaseConfig'
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useNavigate} from 'react-router-dom'
import CustomDialog from './CustomDialog'







// const prompt = `Generate travel plan for location: {location}, for {totalDays} for {traveler} with a {budget} ,give me a hotels options list with hotelname, hotel address, price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placename, place details, place image url, geo coordinates, ticket pricing, time t travel each of the location for 3 days with each day plan with best time to visit in json format.`









const CreateTrip = ({user}) => {
  const [place, setPlace] = useState();
  const [formData, setFormData]= useState([]);
  const [openDialog, setOpenDialog]= useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleInputChange= (name, value)=> {
    setFormData({
      ...formData, 
      [name]: value
    })
  }

  useEffect(()=> {
    // console.log(formData)
  }, [formData])




  const generateFormData= async ()=> {

    // const user = localStorage.getItem('user')

    if(!user) {
      setOpenDialog(true)
      return;
    }


    if (!formData?.location || !formData?.No_of_days || !formData?.Budget || !formData?.Type  ){
      return toast.error('Complete all the fields to generate your trip')
    }

    setLoading(true)

    const FINAL_PROMPT = AI_PROMPT
    .replace('{location}', formData.location.formatted_address)
    .replace('{totalDays}', formData?.No_of_days)
    .replace('{traveler}', formData?.Type)
    .replace('{budget}', formData?.Budget)
    .replace('{totalDays}', formData?.No_of_days)


    console.log(FINAL_PROMPT)

    const result = await chatSession.sendMessage(FINAL_PROMPT)
    console.log(result.response.text()) 
    setLoading(false)
    saveAiTrip(result.response.text())
  
  }

  const cleanedFormData = {
    ...formData,
    location: formData.location ?  {
      lat: formData.location.geometry.location.lat(),
      lng: formData.location.geometry.location.lng(), 
    } : null
    
  }

  const saveAiTrip= async(TripData)=> {
    setLoading(true)
    const user = JSON.parse(localStorage.getItem('user'))
    const docId = Date.now().toString()
    await setDoc(doc(db, 'AiTrips', docId), {
      userSelection: cleanedFormData,
      tripData: JSON.parse(TripData),
      userEmail: user.email,
      id: docId
    })

    setLoading(false)
    navigate('/viewTrip/'+docId)
  }

  const GetUserProfile = (tokenInfo)=> {
      axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?acess_token=${tokenInfo}`,{
        headers: {
          Authorization: `Bearer ${tokenInfo.access_token}`,
          Accept: 'Application/json'
        }
      }).then((response)=> {
        console.log(response)
        localStorage.setItem('user', JSON.stringify(response.data))
      })
      setOpenDialog(false);
      generateFormData();
  }

  

  
 
 
  return (
    <div className='flex flex-col sm:px-10 md:px-32 lg:px-56 xl:px-72 px-4 mt-12'>
        <h2 className='font-bold text-3xl'>Tell us your travel preferences 🗺️</h2>
        <p className='text-gray-500 text-xl mt-4' >Just provide some basic information, and our trip planner will generate a customized itinerary based on your preferences.</p>

        <div className='mt-10 flex flex-col gap-10'>
            <div>
                <h2 className='text-xl font-medium'>
                    Provide your choice of destination!!
                </h2>
                <ReactGoogleAutocomplete  onPlaceSelected={(value)=> {
                  setPlace(value); 
                  handleInputChange('location', value)}}
    
                 className='mt-3 h-9 max-w-230 w-[100%] border-1 border-gray rounded-[8px] pl-3' apiKey= {import.meta.env.VITE_GOOGLE_PLACE_API_KEY}  />                    
            </div>

            <div>
              <h2 className='text-xl font-medium'>How many days are you planning your trip?</h2>
              <Input type='Number'  min={1} className='mt-2' placeholder = 'Ex.2' onChange={(e)=>{
                handleInputChange('No_of_days', e.target.value )
              }}/>
            </div>
        </div>


        <div className='mt-10 flex flex-col gap-4'>
          <h2 className='text-xl font-medium'>What is your Budget? </h2>

          <div className='flex gap-12 flex-wrap'>
            {SelectBudgetOptions.map((items, index)=> {
              return (
                <div onClick={()=> {
                  handleInputChange('Budget', items.title )
                }} key={index} className={`flex flex-col justify-center max-w-66 w-[100%]  min-h-34 border-[1.6px] border-gray-200 rounded-[8px] pl-4 hover:shadow-lg cursor-pointer ${formData?.Budget == items.title&&'shadow-lg border-red-950'}`}>
                <p className='text-[32px]'>{items.icon}</p>
                <h2 className='font-bold text-[18px]'>{items.title}</h2>
                <p className='text-[14px] opacity-[0.6]'>{items.desc}</p>
                </div>
              )
            })}
          </div>
        </div>

        <div className='mt-10 flex flex-col gap-4'>
          <h2 className='text-xl font-medium'>Who do you plan on traveling with on your next adventure?</h2>

          <div className='flex gap-x-12 gap-y-4 flex-wrap'>
            {SelectTravelList.map((items, index)=> {
              return (
                <div key={index} onClick={()=> {
                  handleInputChange('Type', items.people)
                }} className={`flex flex-col max-w-66 w-[100%] justify-center min-h-34 border-[1.6px] border-gray-200 rounded-[8px] pl-4 hover:shadow-lg cursor-pointer ${formData.Type == items.people&& 'border-red-950 shadow-lg'}`}>
                  <p className='text-[32px]'>{items.icon}</p>
                  <h2 className='font-bold text-[18px]'>{items.title}</h2>
                  <p className='text-[14px] opacity-[0.6]'>{items.desc}</p>
                  <p className='text-[14px] opacity-[0.6]'>{items.people}</p>                
                </div>
              )
            })}
          </div>
        </div>  


       
        <div className='flex justify-center mt-4 mb-24'>
          

          {/* <Button onClick={generateFormData} className= 'h-[40px] cursor-pointer'> {loading ? <AiOutlineLoading3Quarters className='animate-spin'> : 'Generate Trip'} </Button> */}
          <Button onClick={generateFormData} className={'h-[40px] cursor-pointer'}> {loading ? <AiOutlineLoading3Quarters className='animate-spin'/>: 'Generate Trip'} </Button>
        </div>

        

        <DialogBox openDialog = {openDialog} GetUserProfile={GetUserProfile} loading={loading}/>

        {/* <CustomDialog openDialog = {openDialog} GetUserProfile={GetUserProfile} loading={loading} /> */}


    
    </div>
  )
}

export default CreateTrip