import NavBar from "./NavBar"
import {Link} from 'react-router-dom'
const SignIn = () => {
    return (
        <div className="flex  items-center flex-col  h-10  gap-5  ">
            <NavBar />
            <form action="" className="flex flex-col items-center border-1 border-gray-200 w-1/3 py-5 pl-1 pr-1 gap-4 rounded-3xl ">
                <h1 className="font-semibold text-2xl text-black">Sign In</h1>
                <p className="text-l text-gray-600">Access your account</p>
                <div className="w-[70%] flex flex-col gap-2 ">
                    <p className=" flex flex-col gap-2">Email Address</p>
                    <input type="text" placeholder="sample@gmail.com" className="border-2 border-gray-500 rounded-xl w-full px-1 py-3 focus:outline-none focus:border-blue-800 " />
                </div>
                <div className="w-[70%] flex flex-col gap-2">
                    <p className=" text-gray-800">Password</p>
                    <input type="password" placeholder="sample123" className="border-2 border-gray-500 rounded-xl w-full px-1 py-3 focus:outline-none focus:border-blue-800" /></div>
                <div className="flex  w-[70%] gap-6 m-5 justify-between">
                    <div className="flex gap-2"> <input type="checkbox" className="h-5 w-5"
                    />
                        <p classname="">Remember me</p></div>
                    <div><p className="hover:text-blue-500  hover:underline cursor-pointer">    Forgot password?</p></div>
                </div>
                <button className="bg-blue-600 text-white px-1 py-2 rounded-xl  hover:bg-blue-900 cursor-pointer w-[70%]">Sign In</button>
                <p className=" border-1 border-gray-400  w-[70%] mt-5 "></p>

                <Link to="/signUp" className="pb-5 hover:underline">Already have an account?<span  className="hover:text-blue-500  pb-5 cursor-pointer">signin here</span></Link>

            </form>
        </div>
    )
}
export default SignIn