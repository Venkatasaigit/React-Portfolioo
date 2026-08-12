import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


function Dashboard() {

  const { user } = useContext(AuthContext);


  return (

    <section className="dashboard">

      <h1>Welcome {user ? user.name : "Guest"}</h1>

      <p>
        This is your dashboard.
      </p>

    </section>

  );

}


export default Dashboard;