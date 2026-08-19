import data from "./utils/data";
import "./App.css";
import Users from "./pages/Users";

const { USERS, MESSAGES } = data;

function App() {
  return (
    <section className="container mx-auto">
      <Users users={USERS} />
    </section>
  );
}

export default App;
