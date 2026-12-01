"use client"
import React from 'react'
import Link from 'next/link'
import { signOut } from 'next-auth/react'
import { useState,useEffect } from 'react'
import { useSession } from 'next-auth/react'
const Account_Hamburger = () => {
   const{data :session}=useSession()
   const [UserData, setUserData] = useState("")
   useEffect(() => {
     try{
      async function fetchUserData(){
         const user= await fetch('/api/user')
          const userData=await user.json()
          setUserData(userData)
          console.log("userData",UserData)
          
        }
        fetchUserData()
        // if(!UserData) return <div>Loading...</div> 
      }catch(err){
        console.log("Error in fetching user data",err.message)
     }
    
   }, [])
  //  if(!UserData) return <div>Loading...</div>
  return (<>
    <div className="dashboardOptionBox flex max-sm:top-[102px] flex-col w-[12%] absolute top-13.75 right-0.75 max-sm:w-[32%] max-sm:right-[43px] max-md:w-[25%] max-md:right-[35px] max-lg:w-[22%] max-lg:right-[25px]">
    <div className="dashboardOptions flex flex-col z-300 text-center overflow-hidden bg-gray-500 w-full rounded-[7px]">    
  {UserData?<div className="options"><Link href="/Dashboard"><button className='DashButton hover:bg-gray-500 py-1.5 px-[18px] cursor-pointer flex border-none w-full bg-gray-400'>Dashboard</button></Link>
    <Link href={`/${UserData?.Username ??"Addi"}`}><button className='DashButton hover:bg-gray-500 py-1.5 px-4.5 cursor-pointer flex border-none w-full bg-gray-400'>Your Page</button></Link>
  <button className='DashButton hover:bg-gray-500 py-1.5 px-4.5 cursor-pointer flex border-none w-full bg-gray-400' onClick={()=>{signOut({callbackUrl:"/login"})}}>Sign Out</button></div>:"Wait..."}
    </div>
      </div></>
  )
}

export default Account_Hamburger
