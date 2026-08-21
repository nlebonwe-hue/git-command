import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

type User = {
  id: string;
  gender: string;
  picture: string;
  age: number;
  LastName: string;
  firstName: string;
  email?: string;
  phone: string;
  address: string;
  about: string;
  birthDate: string;
};
function UserDetails() {
  let { userId } = useParams();
  const [user, setUser] = useState<User>();
  const getOneUser = async () => {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/users/${userId}`,
    );
    const user = await response.json();
    setUser(user);
  };
  useEffect(() => {
    getOneUser();
  });
  return (
    <article>
      <div className="flex">
        <div>
          <h3 className="text-lg">
            {user?.gender} {user?.firstName} {user?.LastName}
          </h3>
          <p>{user?.email}</p>

          <p>{user?.phone}</p>
        </div>
      </div>
    </article>
  );
}

export default UserDetails;
