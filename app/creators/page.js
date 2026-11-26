"use client"
import Creators_Page from '../components/Creators_Page'
import { useEffect,useState } from 'react'
const page = () => {
  const [Creators, setCreators] = useState([])
  const [Loading, setLoading] = useState(true)
  const [Search, setSearch] = useState("")
  async function getCreators() {
    let  response=await fetch("/api/Creators")
  if(!response.ok){
    throw new error("failed to fetch data")
  }
    let data=await response.json()
    if(data){
      setLoading(false)
      setCreators(data.creators)
    }
    
  }
     useEffect(() => {
       getCreators()
    }, [])
    
    return (
      <>
   <div className="creatorPage">
     <div className="appIntro flex items-center justify-center font-bold text-[17px] mt-4 mb-4 bg-[#0c0f2e] gap-2.75">
     <div className="text">Get Me a Chai </div>
     <img src="\tea_cup_image-removebg-preview.png" alt="" width={40}/>
     </div>
     <div className="Heading text-5xl font-bold text-center mb-3">Discover creators</div>
     <div className="subheading text-center text-gray-300">Buy a creator a chai and help them keep making great things.</div>
     <div className="searchElement flex items-center justify-center">
     <div className="searchBar mt-9 bg-transparent relative w-[36vw] max-[706px]:w-[85vw]">
       <input type="text" id="search" placeholder='Search creators...'  className='bar border-white border py-4 pl-11 w-full rounded-4xl' value={Search} onChange={(e)=>{setSearch(e.target.value)}}/>
         <img src="/search.png" alt="" width={19} className='absolute top-1/2 left-3 -translate-y-1/2'/>
     </div>
     </div>
     <Creators_Page creators={Creators} Loading={Loading} Search={Search}/>
     </div>

    </>
  )
}

export default page
