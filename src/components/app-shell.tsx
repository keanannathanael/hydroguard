"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ScrollMotionProvider } from "@/components/animation-system";
import { Activity, BarChart3, BookOpen, Compass, Droplets, LayoutDashboard, Map, Menu, Settings, ShieldCheck, X } from "lucide-react";

const nav = [
  { href:"/", label:"Ringkasan", icon:LayoutDashboard },
  { href:"/simulator", label:"Simulasi banjir", icon:Droplets },
  { href:"/evacuation", label:"Perencana evakuasi", icon:Compass },
  { href:"/analytics", label:"Analisis risiko", icon:BarChart3 },
  { href:"/challenges", label:"Tantangan", icon:ShieldCheck },
  { href:"/scenarios", label:"Skenario tersimpan", icon:BookOpen },
  { href:"/settings", label:"Pengaturan", icon:Settings }
];
export function AppShell({children}:{children:React.ReactNode}){
 const path=usePathname(); const [open,setOpen]=useState(false);
 return <ScrollMotionProvider><div className="app-frame">
  <aside className={`sidebar ${open?"open":""}`}>
   <div className="brand"><Image src="/logo/hydroguard.svg" alt="HYDROGUARD" width={38} height={38}/><div><strong>HYDROGUARD</strong><small>LAB BANJIR PERKOTAAN</small></div><button className="mobile-menu" aria-label="Tutup menu" onClick={()=>setOpen(false)}><X size={18}/></button></div>
   <div><div className="nav-label">RUANG KERJA</div><nav className="nav-list">{nav.map(item=>{const Icon=item.icon;const active=path===item.href;return <Link key={item.href} href={item.href} onClick={()=>setOpen(false)} className={`nav-link ${active?"active":""}`}><Icon size={16} strokeWidth={1.8}/>{item.label}</Link>})}</nav></div>
   <div className="side-foot"><div style={{display:"flex",alignItems:"center",gap:7,marginBottom:7}}><Activity size={13}/> MESIN SIMULASI LOKAL</div>Model edukatif · Bukan sistem peringatan resmi</div>
  </aside>
  <main className="main-area"><header className="topbar"><div style={{display:"flex",alignItems:"center"}}><button className="mobile-menu" aria-label="Buka menu" onClick={()=>setOpen(true)}><Menu size={19}/></button><span className="crumb">HYDROGUARD / {nav.find(n=>n.href===path)?.label.toUpperCase()??"RUANG KERJA"}</span></div><div className="live-pill"><span className="live-dot"/> SIMULASI SIAP</div></header>{children}</main>
 </div></ScrollMotionProvider>
}
