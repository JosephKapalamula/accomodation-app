 import { input } from "framer-motion/client"
import { Search  } from "lucide-react"
 import { useState } from "react"
 

 export default function SerchC (){
    const [inputValue, setInputValue] = useState("")
    console.log(inputValue)
    return <div className="ml-4 bg-gray-100  rounded-2xl py-2 px-4 flex">
      <Search size={20} color="gray"/>
      <input 
      placeholder="search here"
      style={{outline:"none"}}
      className="ml-2"
      onChange={(e) => setInputValue(e.target.value)}
      />
    </div>
 }