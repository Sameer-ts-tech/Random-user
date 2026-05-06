import "./UserCard.css";

const UserCard = ({ user, onView }) => {
  return (
    <div className="user-card">
      <img src={user.picture.large} alt={user.name.first} />

      <div className="user-info">
        <h3>
          {user.name.title} {user.name.first} {user.name.last}
        </h3>

        <p><b>Email:</b> {user.email}</p>
        <p><b>Age:</b> {user.dob.age}</p>

        <button onClick={() => onView(user)} className="view-btn">
          View Details
        </button>
      </div>
    </div>
  );
};

export default UserCard;