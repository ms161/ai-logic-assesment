'use client'
import { ChangeEvent, SubmitEvent, useState } from "react"
import { isLoggedInKey, userEmail, userPassword } from "../constants"
import { useRouter } from "next/navigation"

const LoginPage = () => {
    const [email, setEmail] = useState<string>('')
    const [password, setPassword] = useState<string>('')
    const [error,setError]=useState('')
    const route=useRouter()

    const handleLogin = (e: SubmitEvent<HTMLFormElement>) => {
        try {
            e.preventDefault()
            if(!email){
                setError('Email is required')
                return
            }
           else if(!password){
                setError('Password is required')
                return
            }
            
            if(email=== userEmail && password===userPassword ){
                localStorage.setItem(isLoggedInKey,JSON.stringify(true)) 
                document.cookie='token=thisIsForTest'
                route.replace('/product')
            }
            else {
                setError('Email or password is incorrect.')

            }

        } catch (error) {
            console.log(error)
        }

    }

    const onEmailChange = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
      
        setEmail(e.target.value)

    }
    const onPassChange = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        setPassword(e.target.value)
    }

    return (
        <div className="flex items-center justify-center h-[100vh]">
            <form onSubmit={(e) => handleLogin(e)} className="shadow-lg p-4 rounded-lg flex flex-col gap-4">
            <h1>Login</h1>
                <input onChange={(e) => onEmailChange(e)} placeholder="Email" className="border border-gray-300 rounded-md p-2" type="email" />
                <input onChange={(e) => onPassChange(e)} placeholder="Password" className="border border-gray-300 rounded-md p-2" type="password" />
                {
                    error && <p className="text-red-800">{error}</p>
                }
                <button className="rounded-lg p-2 bg-blue-950 text-white cursor-pointer">Login</button>
            </form>
        </div>
    )
}

export default LoginPage
