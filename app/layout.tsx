import type { Metadata } from "next";
import { Cormorant_Garamond, League_Spartan, Montserrat } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";
const serif=Cormorant_Garamond({subsets:["latin"],weight:["500","600"],variable:"--serif"});
const sans=Montserrat({subsets:["latin"],variable:"--sans"});
const display=League_Spartan({subsets:["latin"],variable:"--display"});
export const metadata:Metadata={title:"Naleek Properties | Houston Real Estate",description:"Homes for sale and lease in Houston and Richmond, Texas."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" className={`${serif.variable} ${sans.variable} ${display.variable}`}><body><Navbar/><main>{children}</main><Footer/></body></html>}
