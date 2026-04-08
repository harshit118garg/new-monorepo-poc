import { UI, HOOKS } from "shared";
import "./App.css";
import Users from "./Users";

const { Button, Card } = UI();
const { useStorage } = HOOKS();

function App() {
  const [count, setCount] = useStorage<number>("clickCount", 0, "session");

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <>
      <h2>Root App</h2>
      <Button label="Click Me" onClick={handleClick} />
      <Card.Root size="medium" style={{ maxWidth: "400px" }}>
        <Card.Header>
          <Card.Title>Project Update</Card.Title>
          <Card.Description>Deployment successful to production.</Card.Description>
          <Card.Action>
            <Button label="View Logs" variant="blur" onClick={() => {}} />
          </Card.Action>
        </Card.Header>

        <Card.Content>
          <p>All 14 microservices are reporting healthy status. Latency is down by 12%.</p>
        </Card.Content>

        <Card.Footer>
          <Button label="Dismiss" variant="primary" style={{ marginRight: "8px" }} onClick={() => {}} />
          <span style={{ fontSize: "12px", color: "#64748b" }}>Last updated 2m ago</span>
        </Card.Footer>
      </Card.Root>

      <Users />
    </>
  );
}

export default App;
