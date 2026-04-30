import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { CartProvider } from "@/components/cart-provider";
import { AIWidget } from "@/components/ai-widget";
export const metadata:Metadata={title:"Aaliyah’s Grace",description:"Luxury skincare, haircare, body care and kids essentials."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><CartProvider><nav className="nav"><div className="container nav-inner"><Link href="/" className="brand"><div className="logo">AG</div><div><strong>Aaliyah’s Grace</strong><span style={{display:"block",color:"var(--muted)",fontSize:".76rem"}}>Grace in Every Shade</span></div></Link><div className="links"><Link href="/shop">Shop</Link><Link href="/kids">Kids</Link><Link href="/account">Account</Link><Link href="/dashboard">Dashboard</Link><Link href="/delivery">Delivery</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div><Link href="/shop" className="ghost">Shop</Link></div></nav>{children}<AIWidget/><footer className="footer"><div className="container"><strong>Aaliyah’s Grace</strong><p>© 2026 Aaliyah’s Grace. Grace in Every Shade.</p></div></footer></CartProvider></body></html>}
