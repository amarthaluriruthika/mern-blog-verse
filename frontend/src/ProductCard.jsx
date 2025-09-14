const ProductCard = () => {
    // border:1px solid black
    // width:300px;
    // display:flex
    // flex-direction:column
    // align-items:center
    //small:sm
    //large:lg
    //medium:md
    //padding-top:pt-4(16px)
    //padding-yaxis:py
    //border radius:29px
    return (
        <div className="border-2 border-b-rose-950 w-[380px] flex flex-col items-center gap-10 py-4 rounded-4xl">
            <img src="watch.jpg" alt="" className="w-[200px] h-[200px] border-2 border-amber-950  border-b-gray-400 rounded-full " />
            <div className="flex flex-col gap-5 items-center">
                <h2 className="font-bold text-3xl text-blue-800">Watch</h2>
                <p className="text-xl text-amber-900 text-center">This is a sample product on this webpage</p>
                <p className="text-2xl font-bold text-green">$30.00</p>

            </div>
            <button className="bg-blue-400 text-white w-[90%] py-4 rounded-2xl cursor-pointer hover:bg-blue-600">Add to cart</button>

        </div>
    )
}
export default ProductCard