import data from "./utils/data";
import "./App.css";
import Users from "./pages/Users";

const { USERS, MESSAGES } = data;

function App() {
  return (
    <section>
      <Users users={USERS} />
    </section>
  );
}

export default App;
