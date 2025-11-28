import React, { useEffect, useState } from 'react'
import { Button } from '../ui/button'
import logo from '/public/logo.svg'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { googleLogout, useGoogleLogin } from '@react-oauth/google'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  
} from "@/components/ui/dialog"
import { IoCloseSharp } from "react-icons/io5";
import axios from 'axios'
import { FcGoogle } from "react-icons/fc";
import { AiOutlineLoading3Quarters } from "react-icons/ai";




const Header = () => {

  // const user = JSON.parse(localStorage.getItem('user'))

  const [openDialog, setOpenDialog]= useState(false);
    const [loading, setLoading] = useState(false);

    const user = JSON.parse(localStorage.getItem('user'))

  // useEffect(()=> {
  //  console.log(JSON.parse(user));
   
  // },[user])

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
    window.location.reload()
}


  const login = useGoogleLogin({
        onSuccess: (codeResponse)=> GetUserProfile(codeResponse),
        onError: (error) => console.log(error)
     })

  

  return (
    <div className='p-3 shadow-sm flex items-center justify-between px-5'>
        <div className='flex items-center gap-2'>
            {logo && <img src={logo} alt="logo" />}
            <h1 className='font-bold'>Plan Your Trip Today</h1>
        </div>
        <div>
            {user ? <div className='flex'>

              <Popover>
                <PopoverTrigger>
                <img src={user?.picture} alt="userImage" className='h-[30px] w-[30px] rounded-full'/>
                </PopoverTrigger>
                <PopoverContent>
                  <h2 className='cursor-pointer' onClick={()=>{
                    googleLogout 
                    localStorage.clear();
                    window.location.reload();
                    
                  }}>LogOut</h2>
                </PopoverContent>
              </Popover>
            </div> : 
            
            <Button onClick = {()=> setOpenDialog(true)} className='cursor-pointer'>Sign in</Button>}
        </div>

        <Dialog open = {openDialog}>
        
        <DialogContent>
          <DialogHeader>
          <IoCloseSharp className= "absolute right-4 top-4 z-1 cursor-pointer"/>
          <DialogTitle className='flex items-center gap-2'>
            
            <img src="/logo.svg" alt="logo" />
            Plan Your Trip Today!!!
            </DialogTitle>
            <DialogDescription>
              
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
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default Header