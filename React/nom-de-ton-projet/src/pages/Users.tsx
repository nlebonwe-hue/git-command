type User = {
  id: string;
  gender: string;
  picture: string;
  age: number;
  surname: string;
  firstName: string;
  email: string;
  phone: string;
  address: string;
  about: string;
  birthDate: string;
};
type Props = { users: User[] };

function Users(props: Props) {
  const users = props.users;
  return (
    <section className="grid">
      {users.map((user: User) => (
        <article className="user">
          <h3>
            {user.firstName} {user.surname}
          </h3>
          <p>{user.id}</p>
          <p>{user.picture}</p>
          <p>{user.gender}</p>
          <p>{user.gender}</p>
          <p>{user.phone}</p>
          <p>{user.email}</p>
          <p>{user.address}</p>
          <p>{user.about}</p>
          <p>{user.phone}</p>
          <p>{user.birthDate}</p>
        </article>
      ))}
    </section>
  );
}

export default Users;
