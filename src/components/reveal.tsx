"use client";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
export function Reveal({children,delay=0,className=""}:{children:ReactNode;delay?:number;className?:string}) {
 const reduce=useReducedMotion();
 return <motion.div className={className} initial={reduce?false:{opacity:0,y:44,scale:.96}} whileInView={{opacity:1,y:0,scale:1}} viewport={{once:true,amount:.14}} transition={{duration:.85,delay,ease:[.22,1,.36,1]}}>{children}</motion.div>;
}
