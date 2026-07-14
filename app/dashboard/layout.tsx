import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Sidebar from "./_components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Adjust your profile settings and information",
};

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
    <body className="min-h-full flex flex-col">
        <div className="flex flex-row">
            <Sidebar />
            <div className="w-full bg-lime-50 min-h-lvh p-5">
                <h1 className='text-2xl font-bold text-lime-900'>Welcome to the Dashboard</h1>
                {children}
            </div>
        </div>
        
    </body>
    </html>
  );
}
