import {React}from 'react'
import {Link} from 'react-router-dom'
const NavBar = () => {
    return (
        <div className="flex justify-around  items-center border-1 border-gray-100  w-full pt-2 h-15 gap-5  ">
            <h1 className="text-xl font-bold text-black">BlogVerse</h1>
            <Link to="/" className="text-gray-700  bg-purple-200 hover:bg-purple-300  px-4 py-1 rounded-xl cursor-pointer ">Home</Link>
            <div className="flex gap-5 justify-center">
                <Link to="/SignIn" className="font-semibold text-gray-700 cursor-pointer hover:bg-blue-200 rounded-xl py-1 px-3"> Sign In</Link>
                <Link to="/SignUp" className="bg-blue-600 text-white px-4 py-0.5 rounded-xl cursor-pointer">Sign Up</Link></div>
        </div>
    )
}
export default NavBar