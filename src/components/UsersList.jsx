import { useEffect, useState } from "react";
import { getUsers } from "../services/api";
import UserCard from "./UserCard";
import UserModal from "./UserModal";
import "./UsersList.css";

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <h2 className="loading">Loading users...</h2>;

  return (
    <div className="container">
      <h1 className="title">Users Profile</h1>

      <div className="grid">
        {users.map((user) => (
          <UserCard
            key={user.login.uuid}
            user={user}
            onView={setSelectedUser}
          />
        ))}
      </div>

      {/* Modal */}
      <UserModal
        user={selectedUser}
        onClose={() => setSelectedUser(null)}
      />
    </div>
  );
};

export default UsersList;