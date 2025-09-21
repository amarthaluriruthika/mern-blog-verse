import {React}from 'react'
import {Link} from 'react-router-dom'
const NavBar = () => {
    return (
        <div className="flex justify-around  items-center border-1 border-gray-100   w-[1/7] md:w-full pt-2 h-15 gap-0.5 md:gap-3 ">
            <h1 className="text-xl font-bold text-black pr-1 md:pr-0.5">BlogVerse</h1>
            <Link to="/" className="text-gray-700  bg-purple-200  px-1 py-1  pl-2 pr-1 hover:bg-purple-300 rounded-xl cursor-pointer ">Home</Link>
            <div className="flex gap-5 justify-center">
                <Link to="/SignIn" className="font-semibold text-gray-700 cursor-pointer hover:bg-blue-200 rounded-xl py-1 px-2"> Sign In</Link>
                <Link to="/SignUp" className="bg-blue-600 text-white px-2  md:px-3 py-1 rounded-xl cursor-pointer">Sign Up</Link></div>
        </div>
    )
}
export default NavBar