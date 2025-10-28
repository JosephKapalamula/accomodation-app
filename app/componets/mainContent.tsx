
import { time } from "console";
import Days from "./days";
import Card from "./card";


import {GraduationCap} from "lucide-react";

const course=[
    {
        id:1,
        name:"BICT 4706",
        title:"DATA SCIENCE47",
        time:"10:00 AM - 12:00 PM",
        room:"ICT LAB 2",
        hoursRemaining:"1h 30m remaining"
    },
    {
        id:2,
        name:"BICT 4709",
        title:"DATA SCIENCE47",
        time:"1:00 PM - 3:00 PM",
        room:"ICT LAB 3",
        hoursRemaining:"2h 0m remaining"
    },
    {
        id:3,
        name:"BICT 4712",
        title:"DATA SCIENCE47",
        time:"3:30 PM - 5:30 PM",
        room:"ICT LAB 1",
        hoursRemaining:"2h 30m remaining"

    }]

export default function MainContent(){
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday','Sunday'];

    const curentDay = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    return(
        <div className=" lounded-lg ml-3  overflow-hidden">
            <div className="m-6">
            <div className="flex justify-between" >
                <h1 className="text-green-700  text-2xl font-medium ">Good Afternoon  <span className="text-black"> Joseph 👋!</span></h1>
                <div className="flex items-center bg-green-600 rounded-xl px-4 py-2">
                <GraduationCap color="white" size={24}/> 
                <div className="text-white font-medium text-sm ml-3">DATA SCIENCE</div>
                </div>
    
            </div>
            <div className="flex">
            {days.map((day) => <Days key={day} day={day}  currentDay={curentDay}/>)}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
                    <Card key={i} />
                ))}
            </div>
            
            </div>
        </div>
    )
}
