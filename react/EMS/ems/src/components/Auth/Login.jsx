import React, { useState } from "react";
import "../../index.css";

const Login = ({handleLogin}) => {

  // console.log(handleLogin);
  

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const submitHandler = (e) => {
    e.preventDefault();
    console.log("FORM SUBMITTED", "Email",email,"Password",password);
    handleLogin(email,password)//we are passing data when form submit through this function to the parent
    setEmail('')//setemail and password to empty after submisson
    setPassword('')
  }; //two way binding


  return (
    <div className="w-screen h-screen flex items-center justify-center ">
      <div className="border-2 border-emerald-600 p-20 rounded-xl">
        <form
          action=""
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col items-center justify-center"
        >
          <input
            value={email}  //Give the valuue inside the email
            onChange={(e)=>{setEmail(e.target.value);  //sets the value of the email
            }}
            type="email"
            required
            placeholder="Enter the Email "
            className="text-white border-2 rounded-full border-emerald-600 bg-transparent outline-none px-5 py-3 text-xl placeholder:text-gray-400"
            name="email"
          />
          <input
            value={password}
            onChange={(e)=>{setPassword(e.target.value)}}
            type="password"
            required
            placeholder="Enter the Password"
            className="text-white border-2 rounded-full border-emerald-600 bg-transparent outline-none px-5 py-3 text-xl placeholder:text-gray-400 mt-4"
            name="password"
          />
          <button className=" mt-5 text-white border-none rounded-full border-emerald-600 outline-none px-5 py-3 text-xl bg-emerald-600">
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
