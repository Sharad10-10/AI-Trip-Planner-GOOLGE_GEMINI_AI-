import React from "react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    
  } from "@/components/ui/dialog"
import { Button } from "../ui/button";
import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin } from "@react-oauth/google";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";




const DialogBox = ({openDialog, GetUserProfile, loading}) => {

    const login = useGoogleLogin({
       onSuccess: (codeResponse)=> GetUserProfile(codeResponse),
       onError: (error) => console.log(error)
    })


  return (
    <>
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
    </>
  );
};

export default DialogBox;
