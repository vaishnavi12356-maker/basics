import React, { useState } from "react";
import Products from "./Products";
function App() {
  var [a,b] = useState(69); //a pointing to to the value of the state
  return (
    <div className="w-full h-screen bg-zinc-900 text-white p-5">

      <Products naam="value" data={{name:"vaishnavi",age:21}}/>
    </div>
  )
}

export default App;
