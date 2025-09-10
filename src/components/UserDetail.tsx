import { useParams } from "react-router-dom";

const users = [
  { id: 1, name: "Nguyen Van A", email: "a@gmail.com", address: "Ha Noi" },
  { id: 2, name: "Tran Thi B", email: "b@gmail.com", address: "Hai Phong" },
  { id: 3, name: "Le Van C", email: "c@gmail.com", address: "Da Nang" },
];

export default function UserDetail() {
  const { id } = useParams<{ id: string }>();

  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return <h2>Không tìm thấy user</h2>;
  }

  return (
    <div>
      <h2>Thông tin chi tiết User</h2>
      <p>
        <b>ID:</b> {user.id}
      </p>
      <p>
        <b>Name:</b> {user.name}
      </p>
      <p>
        <b>Email:</b> {user.email}
      </p>
      <p>
        <b>Address:</b> {user.address}
      </p>
    </div>
  );
}
