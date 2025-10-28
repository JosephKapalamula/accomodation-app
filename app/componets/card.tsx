import { div, source } from "framer-motion/client";
import {BookOpen,Timer, Cable,Clock4, User,MapPin} from "lucide-react";  




const course = [
        {
        name:"BICT 4706",
        title:"DATA SCIENCE47",
        time:"10:00 AM - 12:00 PM",
        room:"ICT LAB 2",
        hoursRemaining:"in 1h 30m",
        lectureName:"Dr. John Doe"
        }
]
type CourseType = {
  id: number;
  name: string;
  title: string;
  time: string;
  room: string;
  hoursRemaining: string;
};
export default function Card() {
  return (
    <div className="border-4 border-gray-100 rounded-2xl border-l-gray-400 p-6 shadow  duration-300 ease-in hover:scale-102 hover:shadow-xl">
      <div className="flex">
        <div className="flex items-center">
        <div className="bg-gray-100 p-2 rounded-xl">
        <BookOpen  size={24} color="gray"/>
        </div>
        <div className="ml-4 text-gray-700 text-sm">
          <div className="font-semibold">
          {course[0].name}
          </div>
        <div className="">{course[0].title}</div>
        </div>
        </div>
        <div className="ml-auto flex">
        <Timer size={24} color="gray" />
        <div className="ml-2 text-gray-700">
        {course[0].hoursRemaining}
        </div>
         </div>
      </div>
      <div className="flex items-center mt-4">
        <div className="bg-green-50 p-2 rounded-xl">
        <Clock4  size={18} color="blue"/>
        </div>
        <div className="text-gray-800 ml-4" >
        <div className="font-bold">
        {course[0].time}
        </div>
        <h1 className="text-sm">Class Time</h1>
        </div>
        <div className="flex items-center ml-auto">
          <div className="bg-green-50 p-2 rounded-xl">
           <MapPin size={20} color="blue"/>
          </div>
          <div className="text-gray-800 ml-2">
            <div className="font-bold text-sm">{course[0].room}</div>
          <h1 className="text-sm ">Room</h1>
          </div>
          
        </div>
      </div>

      <div className="flex mt-10 items-center bg-gray-50 rounded-xl py-4 px-4">
      <div className="bg-green-50 p-2 rounded-xl">
      <User  size={18} color="blue"/>
      </div>
      <div className="ml-4">
      <div className="">{course[0].lectureName}</div>
      <h1>Lecture</h1>
      </div>
      
      

      </div>

      
    </div>
  );
}