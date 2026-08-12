import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function Login(){

const {login}=useContext(AuthContext);


const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

function handleLogin(e){

e.preventDefault();


const account =
JSON.parse(localStorage.getItem("user"));


if(
account &&
account.email===email &&
account.password===password
){

login(account);

alert("Login Successful");

}
else{

alert("Invalid Login");

}

}



return(

<div className="auth">

<h1>Login</h1>


<form onSubmit={handleLogin}>

<input
placeholder="Email"
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
onChange={(e)=>setPassword(e.target.value)}
/>

<button>
Login
</button>

</form>

</div>

);

}

export default Login;