"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links=[["About","#about"],["Skills","#skills"],["Projects","#projects"],["Certificates","#certificates"],["Journey","#journey"],["Contact","#contact"]];
export function Navbar(){const [open,setOpen]=useState(false);return <header className="nav-wrap"><nav className="nav-shell"><Link href="/" className="brand" aria-label="Home"><span className="brand-mark">S</span><span>saqib<span className="brand-dot">.</span></span></Link><div className="nav-links">{links.map(([label,href])=><a key={label} href={href}>{label}</a>)}</div><a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={15}/></a><button className="mobile-menu" aria-label="Toggle menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></nav>{open&&<div className="mobile-links">{links.map(([label,href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}</div>}</header>}
