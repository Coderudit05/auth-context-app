import React from 'react'
import { Navigate } from 'react-router-dom';


const ProtectedRoute = ({children}) => {

    const user = localStorage.getItem('authUser');

    // if no old user then redirect to login page

    if(!user){
        return <Navigate to='/login' replace/>;
    }

  return children;
}

export default ProtectedRoute;
