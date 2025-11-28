import React from 'react'
import { Button } from "../ui/button";
import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin } from "@react-oauth/google";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";



const CustomDialog = ({openDialog, GetUserProfile, loading}) => {


    const login = useGoogleLogin({
        onSuccess: (codeResponse)=> GetUserProfile(codeResponse),
        onError: (error) => console.log(error)
     })


  return (
   <div>

    <div className=' bg-gray-500 w-lvw h-lvh absolute '>

    <div open = {openDialog}>
        
        <div>
          <div>
          <IoCloseSharp className= "cursor-pointer"/>
          <div className='flex items-center gap-2'>
            
            <img src="/logo.svg" alt="logo" />
            Plan Your Trip Today!!!
            </div>
            <div>
              
              <span className="text-xl font-bold mt-4">Sign In With Google</span> <br />
              <span>Sign in with Google authentication securely to plan your next trip!!!</span>

              <Button disabled={loading} onClick = {login} className='w-full mt-4 cursor-pointer' > 
                {loading ? <AiOutlineLoading3Quarters /> : 
                <div className="flex gap-2 items-center">
                  <FcGoogle />
                    Sign in
                </div>
                }
                    
            
              </Button>
            </div>
          </div>
        </div>
      </div>
      </div>


   </div>
  )
}

export default CustomDialog