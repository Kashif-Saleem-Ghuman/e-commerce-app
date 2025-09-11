"use client";

import { useState, useEffect, useContext } from "react";
import { Context } from "../../context";
import { authService } from "../../services/authService";

const UserPage = () => {
  const { state, dispatch } = useContext(Context);
  const { user } = state;

  useEffect(async () => {
    // make an api call to the current user
    const response = await authService.currentUser();
    console.log("Current user:", response);
    dispatch({ type: "LOGIN", payload: response.user });
  }, []);
  
  return (
    <div>
      <h1>User Page</h1>
    </div>
  );
};

export default UserPage;
