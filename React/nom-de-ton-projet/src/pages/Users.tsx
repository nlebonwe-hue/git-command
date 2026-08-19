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
function Users({ users }: Props) {
  let usersSorted: User[] = users;

  //faire un trier par civilité
  const sortBy = (field: string) => {
    console.log(field);
    usersSorted = usersSorted.sort((firstUser: User, secondUser: User) => {
      const fieldInFirstUser = firstUser[field as keyof User] || "";
      const fieldInSecondUser = secondUser[field as keyof User] || "";

      if (fieldInFirstUser > fieldInSecondUser) {
        return 1;
      }
      if (fieldInFirstUser < fieldInSecondUser) {
        return -1;
      }

      return 0;
    });
  };
  return (
    <section>
      <div className="flex justify-end items-center text-sm my-2 gap-2">
        <span>Trier par</span>
        <button
          type="button"
          className="border border-gray-100 bg-gray-50 rounded-md px-2 py-1 text-xs"
          onClick={() => sortBy("female")}
        >
          Hommes
        </button>
        <button
          type="button"
          className="border border-gray-100 bg-gray-50 rounded-md px-1 py-2 text-xs"
          onClick={() => sortBy("male")}
        >
          Femmes
        </button>
      </div>
      <div className="grid md:grid-cols-3 gap-4 ">
        {usersSorted.map(
          ({
            firstName,
            surname,
            id,
            email = "Indisponible",
            phone,
            address,
            about,
            birthDate,
            picture,
            gender,
          }: User) => (
            <article className=" text-base bg-slate-400 border border-slate-800 p-1.5 rounded-lg ">
              <h3 className="text-lg">
                {firstName} {surname}
              </h3>
              <p>{id}</p>
              <p>{picture}</p>
              <p>{gender}</p>
              <p>{email}</p>
              <p>{address}</p>
              <p>{about}</p>
              <p>{phone}</p>
              <p>{birthDate}</p>
            </article>
          ),
        )}
      </div>
    </section>
  );
}

export default Users;
