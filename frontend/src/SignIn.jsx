import NavBar from "./NavBar"
import { useState } from "react";
import { Link } from 'react-router-dom';
import { KeyRound } from 'lucide-react';
import { Eye } from 'lucide-react';
import { EyeOff } from 'lucide-react';
const SignIn = () => {
    const [showPassword, setshowPassword] = useState(false);
    const handlePassword = () => {
        setshowPassword((password) => !password)

    }

    return (
        <div className="flex  items-center flex-col    gap-5  ">
            <NavBar />
            <form action="" className="flex flex-col items-center border-1 border-gray-200 w-1/4 shadow-lg py-5 mt-20 ml-2 gap-4 rounded-3xl ">
                <h1 className="font-semibold text-2xl text-black">Sign In</h1>
                <p className="text-l text-gray-600">Access your account</p>
                <div className="w-[70%] flex flex-col gap-2 ">
                    <p className=" flex flex-col gap-2">Email Address</p>
                    <input type="text" placeholder="sample@gmail.com" className="border-2 border-gray-500 rounded-xl w-full px-1 py-3 focus:outline-none focus:border-blue-800 " />
                </div>
                <div className="w-[70%] flex flex-col gap-2">
                    <p className=" text-gray-800">Password</p>

                    <div className="relative">
                        <input type={showPassword?"password":"text"} placeholder="sample123" className="border-2 border-gray-500 
                    rounded-xl w-full pr-1 py-3 pl-10 focus:outline-none focus:border-blue-800" />
                        <KeyRound className="absolute  top-4 left-3 text-gray-400 " />
                        <p onClick={handlePassword}>{showPassword ? <EyeOff className="absolute right-3 top-3 text-gray-500" /> :
                            <Eye className="absolute right-3 top-3 text-gray-500" />}</p>
                    </div>
                </div>
                <div className="flex  w-[70%] gap-6 m-5 justify-between">
                    <div className="flex gap-2"> <input type="checkbox" className="h-5 w-5"
                    />
                        <p classname="">Remember me</p></div>
                    <div><p className="hover:text-blue-500  hover:underline cursor-pointer">    Forgot password?</p></div>
                </div>
                <button className="bg-blue-600 text-white px-1 py-2 rounded-xl  hover:bg-blue-900 cursor-pointer w-[70%]">Sign In</button>
                <p className=" border-1 border-gray-400  w-[70%] mt-5 "></p>

                <Link to="/signUp" className="pb-5 hover:underline">Already have an account?<span className="hover:text-blue-500  pb-5 cursor-pointer">signin here</span></Link>

            </form>
        </div>
    )
}
export default SignIn