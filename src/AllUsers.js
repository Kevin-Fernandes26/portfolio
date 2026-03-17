import React, { useState } from "react";
import { users as usersData } from "./users";
import SingleUser from "./SingleUser";

function AllUsers() {
  const [users, setUsers] = useState([]);
  const [showUsers, setShowUsers] = useState(false);

  const handleAddUsers = () => {
    setUsers(usersData);
    setShowUsers(true);
  };

  const handleDeleteAll = () => {
    setUsers([]);
    setShowUsers(false);
  };

  const deleteUser = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id);
    setUsers(updatedUsers);

    if (updatedUsers.length === 0) {
      setShowUsers(false);
    }
  };

  return (
    <div>
      <h1>User Management</h1>

      {!showUsers ? (
        <button onClick={handleAddUsers}>Add All Users</button>
      ) : (
        <button onClick={handleDeleteAll}>Delete All Users</button>
      )}

      {showUsers && (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <SingleUser key={user.id} user={user} deleteUser={deleteUser} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllUsers;