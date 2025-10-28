import { Geist,Geist_Mono } from "next/font/google";
import "./globals.css";
import { Metadata } from "next";
import { useState,useEffect } from "react";
import { usePathname } from "next/navigation";


const geistSans=Geist({
    variable:"--font-geist-sans",
    subsets:["latin"]
}) 

const geistMono=Geist_Mono({
    variable:"--font-geist-mono",
    subsets:["latin"]
})
export const metadata:Metadata={
    title:"coding vibe",
    description:"Coding by joseph"
}

export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){
    const pathname=usePathname();
    const [isSideBarOpen,setIsSideBarOpen]=useState(false);

    useEffect(()=>{
        setIsSideBarOpen(false);
    },[pathname])



    return(
        <html lang="en">
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                {children}
            </body>
        </html>
    )
}