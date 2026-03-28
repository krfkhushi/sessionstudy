import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";

const SessionCard = ({ session, index }) => {
  const { deleteSession } = useContext(SessionContext);

  const getColor = () => {
    if (session.priority === "High")
      return "red";

    if (session.priority === "Medium")
      return "orange";

    return "green";
  };

  return (
    <div className="box"
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px",
        backgroundColor: getColor()
      }}
    >
      <h3>{session.topic}</h3>

      <p>Subject: {session.subject}</p>

      <p>Duration: {session.duration} minutes</p>

      <p>Priority: {session.priority}</p>

      <p>Date: {session.date}</p>

      <button
        onClick={() => deleteSession(index)}
      >
        Delete
      </button>

    </div>
  );
};

export default SessionCard;