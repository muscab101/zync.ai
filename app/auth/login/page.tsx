"use client" // Aad u muhiim ah maadaama aad isticmaalayso Hooks iyo Events

import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from '@/components/ui/button'
import { FcGoogle } from 'react-icons/fc'
import { LuGithub } from 'react-icons/lu'
import { auth, githubProvider, googleProvider } from '@/lib/firebase'
import { signInWithPopup } from 'firebase/auth'
import { useRouter } from 'next/navigation'

const LoginPage = () => { // Magaca u bilow Capital (LoginPage)
    const router = useRouter()

    const handleLoginGoogle = async() => {
        try {
            await signInWithPopup(auth, googleProvider)
            router.push('/')
        } catch (error) {
            console.error("Google Login error:", error)
        }
    }

    const handleLoginGithub = async() => {
        try {
            await signInWithPopup(auth, githubProvider)
            router.push('/')
        } catch (error) {
            console.error("Github Login error:", error)
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen p-4">
            <Card className="w-full max-w-md bg-muted/5 shadow-sm">
                <CardHeader className="text-start">
                    <CardTitle className="text-2xl font-bold">
                        Zync.ai
                    </CardTitle>
                      <CardDescription>Sign in to your account</CardDescription> 
                </CardHeader>
                <CardContent className='flex flex-col gap-4'>
                    <Button 
                        variant="outline" 
                        onClick={handleLoginGoogle} 
                        className="flex items-center gap-3  hover:bg-muted"
                    > 
                        <FcGoogle className="text-xl" /> 
                        Login With Google
                    </Button>
                    <Button 
                        variant="outline" 
                        onClick={handleLoginGithub} 
                        className="flex items-center gap-3 hover:bg-muted"
                    > 
                        <LuGithub className="text-xl" /> 
                        Login With Github
                    </Button>
                </CardContent>
               <CardFooter className="flex justify-center flex-col gap-2">
  <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent mb-2" />
  <p className="text-xs tracking-widest text-muted-foreground/60 flex items-center gap-2">
    <span className="h-1 w-1 rounded-full bg-primary animate-pulse" />
    Zync.ai uses encrypted authentication
  </p>
</CardFooter>
            </Card>
        </div>
    )
}

export default LoginPage