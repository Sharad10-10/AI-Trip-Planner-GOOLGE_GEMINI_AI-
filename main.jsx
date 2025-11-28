import React from 'react';
import { StrictMode } from 'react';
import { BrowserRouter, Routes, Route, createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from '@/components/custom/Header';
import CreateTrip from '@/components/custom/CreateTrip.jsx'
import { ToastContainer } from 'react-toastify';
import App from '@/components/App'
import { createRoot } from 'react-dom/client'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ViewTrip from '@/components/custom/ViewTrip';



const user = localStorage.getItem('user')

const router = createBrowserRouter([
  {
    path: '/', 
    element: <App />
  },
  {
    path: '/createTrip',
    element: <CreateTrip user={user}/>
  },
  {
    path: '/viewTrip/:tripId',
    element: <ViewTrip />
  }
])




createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_AUTH_CLIENT_ID }>

      <Header user={user}/>
      <RouterProvider router= {router} />
      <ToastContainer position='top-left'/>

    </GoogleOAuthProvider>
  </StrictMode>
)
