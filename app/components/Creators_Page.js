"use client"
import Link from 'next/link'
import React from 'react'

const Creators_Page = ({creators,Loading,Search}) => {
  if(Loading) return <div className='mt-3 text-center text-lg'>Loading creators ...</div>
  if(creators.length===0) return <div>No creators found.</div>
  const gradients=[  "from-purple-500 to-fuchsia-500",
  "from-indigo-500 to-purple-500",
  "from-pink-500 to-orange-400",
  "from-amber-400 to-rose-500",
  "from-emerald-500 to-teal-400",
  "from-sky-500 to-indigo-500"]
  function getGradient(name){
     let hash=0
     for(let ch in name) hash=ch.charCodeAt(0)+(hash<<5)-hash
     return gradients[Math.abs(hash)%gradients.length]
  } 
  if(Search){
    creators=creators.filter((creator)=> creator.Name.toLowerCase().includes(Search.toLowerCase()) )
    if(creators.length==0) return<div className='text-center mt-3 text-lg'>No result found.</div>
  }
  return (
    <>
 
      <div className="creatorBox flex items-center justify-center">  
    <div className='creators grid grid-cols-[repeat(3,350px)] max-[1150px]:grid-cols-[repeat(2,350px)] max-[815px]:grid-cols-[repeat(1,350px)] gap-5 text-white mt-9 mb-10 content-center justify-items-center'>
        {creators.map((creator,index)=>(
     <Link href={`https://get-me-a-chai-khaki-seven.vercel.app/${creator.Username}`}  key={creator._id}> 
     <div className="creator bg-[#181b39] hover:-translate-y-1 w-[350px] h-[200px] p-5 rounded-2xl hover:border hover:border-purple-400 cursor-default">
      <div className="creatorInfoBox flex gap-3 mb-3">
    <div className={`creatorSymbol rounded-full bg-linear-to-br ${getGradient(creator.Name)} w-fit py-4 px-6 font-bold text-lg`}>{creator.Name[0]}</div>
      <div className="creatorInfo">
        <div className="creatorName text-xl">{creator.Name}</div>
        <div className="creatorUsername">@{creator.Username}</div>
      </div>
      </div>

      <div className='creatorAbout text-sm mb-5'>{creator.About??`Lets help ${creator.Name} get a chai!`}</div>
      <div className="supporterInfo flex justify-between">
      <div className="appIntro flex items-center justify-center font-bold text-sm mt-4 mb-4  gap-1.75">
      <img src="\tea_cup_image-removebg-preview.png" alt="" width={20}/>
      <div className="text">{creator.paymentCount} chais </div>
      </div>
     <button id="support" type='button' className='suppbtn cursor-pointer bg-linear-to-r from-purple-600 to-[#b928d7] hover:from-[#b928d7]   hover:to-[#b928d7]   text-sm font-bold rounded-4xl px-6 py-0'>Support</button>
      </div>
      </div>
      </Link>
        ))}
    </div>
    </div>
 
   </>
  )
}

export default Creators_Page
