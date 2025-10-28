import Image from "next/image";
import SideBar from "./componets/sideBar";
import AppBar from "./componets/appBar";
import MainContent from "./componets/mainContent";


export default function Home() {
  return (
    <div className="my-3 mx-4">
       <AppBar/>
    <div className="mt-1 flex">
      <SideBar/> 
      <div className=" bg-white w-full rounded-lg ml-1">  
      <MainContent/>
      </div>
      
    </div>
   
    </div>
  )
    
}
