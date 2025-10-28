import { div } from "framer-motion/client"
import Link from "next/link"
import { UserRound  } from "lucide-react"

export default function Use(){
    return (
        <Link href="#">
        <div className="flex">
        <UserRound className="py mr-3 bg-gray-300 rounded-full" strokeWidth={0.5}
            size={40}
            color="gray"
    


        />
        <div>
            <h1 className="text-sm ">Joseph kapalamula</h1>
            <div className="text-sm">
                jkapalamula20@gmail.com
            </div>
        </div>
        
        </div>
        </Link>
    
    )

}