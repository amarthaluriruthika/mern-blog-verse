import React from "react";
const NavB=()=>{
    return(
        <div   className="flex justify-around h-14 bg-gray-50 border-gray-400 items-center">
            <h1 className="font-bold  text-2xl text-black p-1">BlogVerse</h1>
            <button className="text-l text-gray-600 hover:bg-gray-200  py-1 px-1 rounded-xl cursor-pointer">Home</button>
            <div className="flex gap-3">
                
                <button className=" text-semibold text-l text-gray-800  cursor-pointer">Sign In</button>
                <button className="text-l  bg-blue-600 text-white py-1  px-2 rounded-xl cursor-pointer">Sign Up</button>
            </div>
        </div>
    )

}
export default NavB