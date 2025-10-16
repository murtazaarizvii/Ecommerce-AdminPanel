import React, { useContext } from "react";
import { AdminContext } from "../context/AdminContext";
import "../styles/Users.css";

const Users = () => {
  const { users } = useContext(AdminContext);

  return (
    <div className="users-page">
      <h2>All Users</h2>
      <table>
        <thead>
          <tr><th>Username</th><th>Email</th><th>Date</th></tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td>{u.username}</td>
              <td>{u.email}</td>
              <td>{new Date(u.date).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
