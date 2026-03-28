import SessionForm from "../components/SessionForm";
import SessionList from "../components/SessionList";

function App() {
  return (
    <div>

      <h1 style={{marginTop:"10px", fontFamily:"system-ui"}}>Study Session Planner</h1>

      <SessionForm />

      <SessionList />

    </div>
  );
}

export default App;