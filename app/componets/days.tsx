
interface DaysProps {
    day: string;
    currentDay: String;
}

export default function Days({day,currentDay}:DaysProps){ 
    const isActive = day === currentDay;
    return(
        <div className="mt-6 mr-4 ">
        {isActive ?(
            <div className="text-white bg-green-500 inline-block  px-6 py-2 rounded-2xl text-sm shadow">{day}</div>
        )
        : (
            <div className="text-black bg-gray-100 inline-block  px-6 py-2 rounded-2xl shadow text-sm">{day}</div>
        )
        }
       
        </div>
    )
}