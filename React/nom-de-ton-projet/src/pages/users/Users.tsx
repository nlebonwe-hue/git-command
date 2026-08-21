import { useEffect, useState } from "react";
import data from "../../utils/data";
import { Link } from "react-router-dom";
const { USERS, MESSAGES } = data;

type User = {
  id: string;
  gender: string;
  picture: string;
  age: number;
  surname: string;
  firstName: string;
  email?: string;
  phone: string;
  address: string;
  about: string;
  birthDate: string;
};
type Props = { users: User[] };

//Destructurer Les props
//const users = props.users;
//const { users } = props;
function Users() {
  const [usersSorted, setUsersSorted] = useState<User[]>(USERS);
  const [alphabetOrder, setalphabetOrder] = useState(1);
  //faire un trier par civilité
  const sortBy = (field: string, value: string) => {
    const result = usersSorted.sort((firstUser: User, secondUser: User) => {
      const fieldInFirstUser = firstUser[field as keyof User] || "";
      const fieldInSecondUser = secondUser[field as keyof User] || "";
      let order = 1;
      if (value === "male" || value === "-1") {
        order = -1;
      }
      let sortResult = 0;

      if (fieldInFirstUser > fieldInSecondUser) {
        sortResult = 1;
      }
      if (fieldInFirstUser < fieldInSecondUser) {
        sortResult = -1;
      }

      return sortResult * order;
    });
    setUsersSorted([...result]);
  };

  const sortAlphabetically = () => {
    const result = usersSorted.sort((firstUser: User, secondUser: User) => {
      const fieldInFirstUser = firstUser.firstName;
      const fieldInSecondUser = secondUser.firstName;
      const order = alphabetOrder === 1 ? -1 : 1;
      setalphabetOrder(order);
      let sortResult = 0;

      if (fieldInFirstUser > fieldInSecondUser) {
        sortResult = 1;
      }
      if (fieldInFirstUser < fieldInSecondUser) {
        sortResult = -1;
      }

      return sortResult * alphabetOrder;
    });
    setUsersSorted([...result]);
  };

  const getUsersWithoutAsyncAwait = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((users) => setUsersSorted(users));
  };
  //la plus recommender :
  const getUsersWithAsyncAwait = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    setUsersSorted(users);
  };
  useEffect(() => {
    getUsersWithAsyncAwait();
  }, []);
  return (
    <section>
      <div className="flex justify-end items-center text-sm my-2 gap-2">
        <span>Trier par</span>
        <button
          type="button"
          className="border border-gray-100 bg-green-50 rounded-md px-2 py-1 text-xs"
          onClick={() => sortBy("gender", "male")}
        >
          Hommes
        </button>
        <button
          type="button"
          className="border border-gray-100 bg-blue-50 rounded-md px-1 py-2 text-xs"
          onClick={() => sortBy("gender", "female")}
        >
          Femmes
        </button>
        <button
          type="button"
          className="border border-gray-100 bg-yellow-50 rounded-md px-1 py-2 text-xs"
          onClick={() => sortAlphabetically()}
        >
          DE A - Z / Z -A
        </button>
      </div>
      <div className="grid md:grid-cols-3 gap-4 ">
        {usersSorted.map(
          ({
            id,
            firstName,
            surname,
            email = "Indisponible",
            phone,
            address,
            about,
            birthDate,
            picture,
            gender,
          }: User) => (
            <Link
              to={`/me/users/${id}`}
              className=" text-base bg-slate-400 border border-slate-800 p-1.5 rounded-lg "
              key={id}
            >
              <h3 className="text-lg">
                {firstName} {surname}
              </h3>

              <p>{gender}</p>
              <p>{email}</p>

              <p>{phone}</p>
            </Link>
          ),
        )}
      </div>
    </section>
  );
}

export default Users;
