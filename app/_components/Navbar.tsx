"use client"

import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React, { useState } from 'react'
import { auth } from '@/lib/firebase'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger, 
  DropdownMenuSeparator, 
  DropdownMenuLabel 
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useAuth } from '../hooks/use-auth'
import { LayoutDashboard, LogOut, Moon, Sun, Menu, X } from 'lucide-react'
import { useTheme } from 'next-themes'

const Navbar = () => {
    const { user, loading } = useAuth();
    const { setTheme, theme } = useTheme();
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false); // State-ka menu-ga mobile-ka

    const itemNav = [
        { name: "Home", href: '/' },
        { name: "Features", href: '#features' },
        { name: "Pricing", href: '#pricing' },
        { name: "Docs", href: '/docs' },
        { name: 'Blog', href: '/blog' },
    ]

    return (
        <>
            <nav className="fixed top-5 left-1/2 -translate-x-1/2 w-[95%] max-w-[1200px] h-14 flex items-center justify-between px-6 z-[100] bg-background/70 backdrop-blur-xl border border-foreground/[0.08] rounded-full shadow-sm">
                
                <div className="flex items-center gap-8">
                    {/* Logo */}
                    <Link href="/" className="hover:opacity-80 transition-all flex items-center gap-2">
                        <div className="w-6 h-6 bg-foreground rounded-md flex items-center justify-center">
                            <span className="text-background font-black text-[10px]">Z</span>
                        </div>
                        <h1 className="text-[15px] font-semibold tracking-tight text-foreground">
                            Zync<span className="text-muted-foreground/60">.ai</span>
                        </h1>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center">
                        {itemNav.map((item, index) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link 
                                    key={index} 
                                    href={item.href}
                                    className={`relative px-4 py-1.5 text-[13px] transition-colors duration-300 ${
                                        isActive ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground font-medium"
                                    }`}
                                >
                                    {isActive && (
                                        <motion.div 
                                            layoutId="nav-pill"
                                            className="absolute inset-0 bg-foreground/[0.05] dark:bg-white/[0.1] rounded-full"
                                            transition={{ type: "spring", stiffness: 350, damping: 30 }}
                                        />
                                    )}
                                    <span className="relative z-10">{item.name}</span>
                                </Link>
                            )
                        })}
                    </div>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-3">
                    {user ? (
                        <div className="flex items-center gap-3">
                            <Link href="/dashboard" className="hidden sm:block">
                                <Button variant="outline" size="sm" className="rounded-full h-8 px-4 border-foreground/[0.08] bg-secondary/20 text-[12px] font-medium hover:bg-secondary/40">
                                    Console
                                </Button>
                            </Link>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Avatar className="cursor-pointer h-8 w-8 border border-foreground/[0.08] hover:ring-2 hover:ring-foreground/10 transition-all">
                                        <AvatarImage src={user.photoURL || ""} />
                                        <AvatarFallback className="bg-zinc-800 text-[10px] text-white">
                                            {user.displayName?.charAt(0) || "U"}
                                        </AvatarFallback>
                                    </Avatar>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-60 mt-4 p-1.5 rounded-2xl border-foreground/[0.08] bg-background/95 backdrop-blur-2xl shadow-2xl z-[110]">
                                    <DropdownMenuLabel className="font-normal px-3 py-3">
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-[13px] font-semibold">{user.displayName}</p>
                                            <p className="text-[11px] text-muted-foreground">{user.email}</p>
                                        </div>
                                    </DropdownMenuLabel>
                                    <DropdownMenuSeparator className="bg-foreground/[0.04]" />
                                    <DropdownMenuItem className="cursor-pointer rounded-xl" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                                        <div className="flex items-center w-full text-muted-foreground">
                                            {theme === "dark" ? <Sun className="mr-2.5 h-3.5 w-3.5" /> : <Moon className="mr-2.5 h-3.5 w-3.5" />}
                                            <span className="text-[12px] font-medium">Appearance</span>
                                            <span className="ml-auto text-[10px] font-mono">{theme}</span>
                                        </div>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild className="cursor-pointer rounded-xl">
                                        <Link href="/dashboard" className="flex items-center">
                                            <LayoutDashboard className="mr-2.5 h-3.5 w-3.5 text-muted-foreground" />
                                            <span className="text-[12px] font-medium">Dashboard</span>
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator className="bg-foreground/[0.04]" />
                                    <DropdownMenuItem className="text-red-500 focus:bg-red-500/10 cursor-pointer rounded-xl" onClick={() => auth.signOut()}>
                                        <LogOut className="mr-2.5 h-3.5 w-3.5" />
                                        <span className="text-[12px] font-medium">Sign Out</span>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    ) : (
                        !loading && (
                            <div className="hidden md:flex items-center gap-2">
                                <Link href="/login">
                                    <Button variant="ghost" className="h-8 text-[13px]">Log in</Button>
                                </Link>
                                <Link href="/login">
                                    <Button size="sm" className="rounded-full h-8 bg-foreground text-background font-semibold">Get Started</Button>
                                </Link>
                            </div>
                        )
                    )}

                    {/* Mobile Menu Toggle Button */}
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        className="md:hidden rounded-full h-8 w-8 text-foreground"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X size={18} /> : <Menu size={18} />}
                    </Button>
                </div>
            </nav>

            {/* Mobile Navigation Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed top-20 left-1/2 -translate-x-1/2 w-[90%] bg-background/95 backdrop-blur-2xl border border-foreground/[0.08] rounded-3xl p-6 z-[90] shadow-2xl md:hidden"
                    >
                        <div className="flex flex-col gap-4">
                            {itemNav.map((item, index) => (
                                <Link 
                                    key={index} 
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={`text-lg font-medium ${pathname === item.href ? "text-foreground" : "text-muted-foreground"}`}
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <hr className="border-foreground/[0.05]" />
                            {!user && (
                                <div className="flex flex-col gap-3">
                                    <Link href="/login" onClick={() => setIsOpen(false)}>
                                        <Button variant="outline" className="w-full rounded-2xl">Log in</Button>
                                    </Link>
                                    <Link href="/login" onClick={() => setIsOpen(false)}>
                                        <Button className="w-full rounded-2xl bg-foreground text-background">Get Started</Button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}

export default Navbar