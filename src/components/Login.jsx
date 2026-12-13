import React, { useContext, useState } from "react"
import { Mystore } from "../contextapi/Auth";
import { useForm } from "react-hook-form";
import Hero from "./Hero";

const Login = () => {
  let { setToggle, setLoginuser, loginuser, registereduser } =useContext(Mystore);

  let {register,handleSubmit, reset, formState: { errors }, } = useForm({ mode: "onChange", });

  let [user, setUser] = useState('');
  console.log(user)

  let Formhandlesubmit = (data) => {
    console.log(data)

 let userdata = registereduser.find((elem) => {
     return elem.email === data.email && elem.password === data.password
    })

    setUser(userdata)
    reset()

    if (user) {
      console.log('user logged in');
      localStorage.setItem("log user", JSON.stringify(user));
      setLoginuser(user);
    
    } else {      
    }
 }
  return (
    <div>
      {
      user ? ( <Hero /> ) : <div className="h-screen w-screen flex items-center">
          
          <div className="h-screen w-1/2 border bg-white/10 backdrop-blur-sm p1-15 pt-10">
            <h1 className="text-4xl">Sky<span className="text-lime-400">Mart </span></h1>
 <p className="text-lime-400 font-semibold pt-15">WELCOME BACK</p>
 <h1 className="text-6xl font-sans pt-5">Shop the future. </h1><br/> <span className="text-lime-400">Tc 
     </span>
     <p className="opacity-60 pt-9">Thousands of products lightning-fast delivery,and <br/>Price tha</p>
<div className="flex mt-16 gap-3">
    <div className=" border text-center px-16 py-3 rounded-2xl"><h1 className="text-lime-400">20k+</h1>
<p className="opacity-60">Products</p>
</div>
<div className="border text-center px-16 py-3 rounded-2xl"><h1 className="text-lime-400">20k+</h1>
<p className="opacity-60">Users</p>
</div>
<div className="border text-center px-16 py-3 rounded-2xl"><h1 className="text-lime-400">4.9</h1>
<p className="opacity-60">Rating</p>
</div>
</div>
</div>
<div className="flex justify-center items-center h-screen w-1/2">
<div className="h-90 rounded-2xl bg-white/5 backdrop-blur-sm pl-9 pt-7 pr-7 ">
<h1 className="text-2xl font-semibold font-mono">Sign in</h1>
<p className="opacity-70">Enter your credentails to continue</p>

<form
 className="pt-9" 
 onSubmit={handleSubmit(Formhandlesubmit)}
 >
<input 
className="border w-full rounded-2xl p-2 px-6"
{...register("email",{required:'email is required'})}
type="email" placeholder="Email address"/> <br/>
{errors.email && <p className="text-red-500">{errors.email.message}</p>}

<input 
className="border w-full rounded-2xl p-2 px-6 mt-5"
{...register("password",{required:'password is required', pattern:{value: /^(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,}})}

type="password" placeholder="password"/> <br/>
{errors.password && <p className="text-red-500">{errors.password.message}</p>}

<button 
className="bg-lime-400 border w-full rounded-2xl mt-5 p-3 text black font-semibold"></button>
<p className="text-center pt-4 opacity-70" >Dont't havee an account?
<span 
className="text-lime-300 font-semibold cursor-pointer"
onClick={() => {
    setToggle(prev => !prev)
}}
>Create one</span> </p>
</form>
</div>
</div>
</div>
}
</div>
)
}
export default Login





          