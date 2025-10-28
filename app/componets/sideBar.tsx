"use client";
import { Users, Settings ,User,LogOut} from "lucide-react";
import Link from "next/link";
import clsx from "clsx";
import {X ,LayoutGrid ,Bot ,Laptop}from "lucide-react";
import SidebarMenu from "./sidebarmenu";
 


const navItems = [
  { name: "Home", href: "#", icon: LayoutGrid },
  { name: "Chat Bot", href: "#", icon: Bot },
  { name: "Lecturs", href: "#", icon: Laptop },
  { name: "Settings", href: "#", icon: Settings },
];

export default function Sidebar() {
  return (
    <div className="bg-white  h-140 w-1/4 rounded-lg shadow-lg ">
      <div className="px-3 pt-4">
      <div className="flex">
       <h1 className="text-green-600 font-bold text-xl">Yamwa</h1>
        <div className="ml-auto bg-gray-50  rounded-lg p-3 hover:bg-gray-100">
        <X  color="gray" size={20}/>
        </div>  
      </div >
      <div className="mt-6">
      {navItems.map((item) => (<SidebarMenu key={item.name} icon={item.icon} title={item.name}/>))}
      </div>
      <div className="pl-8">
      <div className="flex items-center mt-2 hover:bg-gray-100 pl-4 py-2 rounded-lg hover:border hover:border-gray-200">
        <div >
        <User size={20}  color="gray"/>
        </div>
        <h1 className="text-gray-700 ml-2">My Profile</h1>
      </div>
      <div className="flex mt-1 items-center   hover:bg-red-100 pl-4 py-2 rounded-lg w-full hover:border hover:border-red-200">
      <div>
      <LogOut  size={18} color="red"/>
      </div >
        <h1 className="ml-2 text-red-500">Sign out</h1>
      </div>
      </div>

      <div className="flex items-center  bg-gray-100 rounded-xl px-4 py-2 shadow border border-gray-200 mt-2">
        <div className="bg-green-600 text-white p-3 rounded-xl text-xl font-bold">
          <h1>
            JK
          </h1>
        </div>
        <div className="ml-4 text-gray-800">
          <h1 className=" text-medium font-semibold">Joseph Kapalamula</h1>
          <h2 className="text-sm ">jkapalamula20@gmail.com</h2>
          <h3 className="text-sm p-1 bg-green-200 inline-block rounded-xl">Student</h3>
        </div>
      </div>

      </div>
    </div>
    
    
  )
}
