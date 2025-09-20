
//import ProductCard from "./Productcard"

import SignIn from "./SignIn"
import Home from "./Home"
import { Routes ,Route} from "react-router-dom" 
import SignUp from "./SignUp"
function App() {


  return (
    <Routes>
     
      
      <Route path="/signup" element={<SignUp/>}/>
      <Route path="/signin" element={<SignIn/>}/>
      <Route path="/" element={<Home/>}/>


   
    </Routes>
  )

}
export default App