const SignUp = () => {
    return (
        <div className="flex   items-center flex-col r mt-10 gap-5">
            <h1 className="text-2xl text-blue-700 font-bold">Join BlogVerse</h1>
            <p className="text-xl text-gray-700 text-center">Create your account and <br ></br>
                start your Blogging journey today</p>
            <form className="flex flex-col border-1 border-black w-1/3 py-2 gap-4 items-center rounded-3xl">
                <div className="w-[90%] flex flex-col gap-2 ">
                    <p className="font-semibold text-md text-gray-700">Full Name </p>
                    <input type="text" placeholder="Enter your Full Name"
                        className="border-1  border-gray-700 w-full 
                    py-2 px-3 rounded-xl focus:outline-none focus:border-purple-500" />
                </div>
                <div className="w-[90%] flex flex-col gap-2">
                    <p className="font-semibold text-md text-gray-700">Email </p>
                    <input type="email" placeholder="Enter your email"
                        className="border-1  border-gray-700 w-full 
                    py-2 px-3 rounded-xl focus:outline-none focus:border-purple-500" />
                </div>
                <div className="w-[90%] flex flex-col gap-2">
                    <p className="font-semibold text-md text-gray-700">Password </p>
                    <input type="password" placeholder="Enter your Password"
                        className="border-1  border-gray-700 w-full 
                    py-2 px-3 rounded-xl focus:outline-none focus:border-purple-500" />
                </div>
                <div className="w-[90%] flex flex-col gap-2">
                    <p className="font-semibold text-md text-gray-700">Confirm Password</p>
                    <input type="password" placeholder="Confirm your Password"
                        className="border-1  border-gray-700 w-full 
                    py-2 px-3 rounded-xl focus:outline-none focus:border-purple-500" />
                </div>
                <div className="flex gap-2 border-1 border-b-gray-800 w-[90%] px-3 py-5 rounded-xl items-center justify-center">
                    <input type="checkbox"
                        className="h-5 w-5  "

                    />
                    <p>I agree to the Terms of Service and Privacy Policy</p>
                </div>
                <button className="bg-purple-600 py-4 w-[90%] text-white rounded-xl font-semibold cursor-pointer">Create Account</button>
                <div className="border-[0.5px] border-gray-400 w-[90%] mt-4"></div>
                <p className="text-gray-700 font-semibold cursor-pointer">Already have an Account?
                    <span className="text-purple-500 cursor-pointer">Sign In here</span></p>
                <button className="text-gray-400 font-semibold hover:bg-gray-200 py-3 w-[90%] rounded-xl ccursor-pointer">Back to Home </button>


            </form>
        </div>
    )
}
export default SignUp