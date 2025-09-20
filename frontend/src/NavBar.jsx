import {React}from 'react'
import {Link} from 'react-router-dom'
const NavBar = () => {
    return (
        <div className="flex justify-around h-16 items-center  w-full pt-1 gap-5  ">
            <h1 className="text-xl font-bold text-black">BlogVerse</h1>
            <Link to="/" className="text-gray-700 hover:bg-blue-200 px-5 py-2 rounded-xl cursor-pointer ">Home</Link>
            <div className="flex gap-5 justify-center">
                <Link to="/SignIn" className="font-semibold text-gray-700 cursor-pointer"> Sign In</Link>
                <Link to="/SignUp" className="bg-blue-600 text-white px-5 py-1 rounded-2xl cursor-pointer">Sign Up</Link></div>
        </div>
    )
}
export default NavBar