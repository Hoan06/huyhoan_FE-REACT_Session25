import { Link } from "react-router-dom";

export default function ListUser() {
  const users = [
    { id: 1, name: "Nguyen Van A", email: "a@gmail.com", address: "Ha Noi" },
    { id: 2, name: "Tran Thi B", email: "b@gmail.com", address: "Hai Phong" },
    { id: 3, name: "Le Van C", email: "c@gmail.com", address: "Da Nang" },
  ];

  return (
    <div>
      <h2>Danh sách User</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id} style={{ marginBottom: "10px" }}>
            <span>
              {user.name} - {user.email}
            </span>
            {"  "}
            <Link to={`/users/${user.id}`}>
              <button>Xem chi tiết</button>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
