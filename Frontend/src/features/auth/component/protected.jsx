
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth"; 
import { Atom } from "react-loading-indicators";


 const Protected = ({children})=>{
    const { loading,user } = useAuth();
  
      if (loading) {

   return (
      <main>

         <Atom
            color="#32cd32"
            size="large"
            text="loading"
            textColor=""
         />

      </main>
   );
}
 
    if(!user){
        return <Navigate to="/login" />
    }
    return children;
}

export default Protected;