import { useState } from "react";

function Signup(){

  const [user,setUser] = useState({
    name:"",
    email:"",
    password:""
  });


  function handleChange(e){

    setUser({
      ...user,
      [e.target.name]: e.target.value
    });

  }


  function handleSubmit(e){

    e.preventDefault();

    localStorage.setItem(
      "account",
      JSON.stringify(user)
    );


    alert("Signup Successful");

  }


  return(

    <div className="auth">

      <h1>Signup</h1>


      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />


        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />


        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
        />


        <button>
          Signup
        </button>


      </form>

    </div>

  );

}

export default Signup;