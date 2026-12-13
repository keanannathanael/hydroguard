"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Activity, BarChart3, BookOpen, Compass, Droplets, LayoutDashboard, Map, Menu, Settings, ShieldCheck, X } from "lucide-react";

const nav = [
  { href:"/", label:"Overview", icon:LayoutDashboard },
  { href:"/simulator", label:"Flood simulator", icon:Droplets },
  { href:"/evacuation", label:"Evacuation planner", icon:Compass },
  { href:"/analytics", label:"Risk analytics", icon:BarChart3 },
  { href:"/challenges", label:"Challenges", icon:ShieldCheck },
  { href:"/scenarios", label:"Saved scenarios", icon:BookOpen },
  { href:"/settings", label:"Settings", icon:Settings }
];
export function AppShell({children}:{children:React.ReactNode}){
 const path=usePathname(); const [open,setOpen]=useState(false);
 return <div className="app-frame">
  <aside className={`sidebar ${open?"open":""}`}>
   <div className="brand"><Image src="/logo/hydroguard.svg" alt="HYDROGUARD" width={38} height={38}/><div><strong>HYDROGUARD</strong><small>URBAN FLOOD LAB</small></div><button className="mobile-menu" aria-label="Close menu" onClick={()=>setOpen(false)}><X size={18}/></button></div>
   <div><div className="nav-label">WORKSPACE</div><nav className="nav-list">{nav.map(item=>{const Icon=item.icon;const active=path===item.href;return <Link key={item.href} href={item.href} onClick={()=>setOpen(false)} className={`nav-link ${active?"active":""}`}><Icon size={16} strokeWidth={1.8}/>{item.label}</Link>})}</nav></div>
   <div className="side-foot"><div style={{display:"flex",alignItems:"center",gap:7,marginBottom:7}}><Activity size={13}/> LOCAL SIMULATION ENGINE</div>Educational model · Not an official warning system</div>
  </aside>
  <main className="main-area"><header className="topbar"><div style={{display:"flex",alignItems:"center"}}><button className="mobile-menu" aria-label="Open menu" onClick={()=>setOpen(true)}><Menu size={19}/></button><span className="crumb">HYDROGUARD / {nav.find(n=>n.href===path)?.label.toUpperCase()??"WORKSPACE"}</span></div><div className="live-pill"><span className="live-dot"/> SIMULATION READY</div></header>{children}</main>
 </div>
}
