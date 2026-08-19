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
  return (
    <section className="grid md:grid-cols-3 gap-4 ">
      {users.map(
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
    </section>
  );
}

export default Users;
