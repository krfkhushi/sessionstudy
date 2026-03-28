import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";
import SessionCard from "./SessionCard";

const SessionList = () => {
  const { sessions } = useContext(SessionContext);
  const totalDuration = sessions.reduce(
  (sum, s) => sum + Number(s.duration),
  0
);

  return (
    <div>

      <div style={{display:"flex",width:"40%", justifyContent:"space-around", margin:"auto", padding:"10px", borderRadius:"10px",flexDirection:"column", alignItems:"center",boxShadow:"0 0 10px rgba(0,0,0,0.1)"}}>
       <h2>Study Sessions</h2>
      <h3>Total Duration: {totalDuration} minutes</h3>
      </div>

      <div className="main">
        {
        sessions.map((session, index) => (
          <SessionCard
            key={index}
            session={session}
            index={index}
          />
          
        ))
      }
      </div>
      

    </div>
  );
};

export default SessionList;