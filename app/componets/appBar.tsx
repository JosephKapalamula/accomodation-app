"use client";
import { Bell, Search } from "lucide-react";
import SearchBar from "./serch"
import User from "./user"

export default function Navbar() {
  return (
    <header className="px-4 py-4 flex  rounded-2xl bg-white items-center justify-between shadow-lg " >
      <h1 className=" font-bold text-green-600 text-xl">Yamwa</h1>
      <SearchBar />
      <div className="ml-auto"> <User /></div>
     
     
    </header>
    
  );
}
