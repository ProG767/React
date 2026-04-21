import { useEffect, useState, Fragment } from "react";

function UserC() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
      });
  }, []);

  return <UserRow user={users} />;
}

function UserRow({ user }) {
  return (
    <ul>
      {user.map((item) => (
        <Fragment key={item.id}>
          <li>{item.name}</li>
          <li>{item.email}</li>
        </Fragment>
      ))}
    </ul>
  );
}

