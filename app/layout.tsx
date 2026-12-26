import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Naqsha Studio | AutoCAD 2D Drafting & Technical Drawings',description:'Professional AutoCAD 2D drafting, logo to CAD conversion, floor plans, elevations and technical drawing services. Based in Pakistan, working worldwide.',keywords:['AutoCAD drafting','2D CAD drawing','logo to CAD','floor plan drawing','technical drafting','Pakistan CAD services'],openGraph:{title:'Naqsha Studio — Precision in every line',description:'Professional AutoCAD 2D drafting and technical drawing services.',type:'website'}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
