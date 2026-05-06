import "./UserModal.css";

const UserModal = ({ user, onClose }) => {
  if (!user) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        
        <span className="close-btn" onClick={onClose}>✖</span>

        <img src={user.picture.large} alt={user.name.first} />

        <h2>
          {user.name.title} {user.name.first} {user.name.last}
        </h2>

        <p><b>Username:</b> {user.login.username}</p>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Phone:</b> {user.phone}</p>

        <p>
          <b>Address:</b> {user.location.street.number},{" "}
          {user.location.street.name}, {user.location.city},{" "}
          {user.location.state}, {user.location.country}
        </p>

        <p>
          <b>Registered:</b>{" "}
          {new Date(user.registered.date).toLocaleDateString()}
        </p>

      </div>
    </div>
  );
};

export default UserModal;