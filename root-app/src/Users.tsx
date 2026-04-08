import React, { useEffect } from "react";
import { HTTP } from "shared";

function Users() {
  const { apiClient } = HTTP();
  
  useEffect(() => {
    apiClient
      .get("https://dummyjson.com/users")
      .then((response) => {
        console.log("Users:", response.data);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []);

  return <div>Get Users</div>;
}

export default Users;
