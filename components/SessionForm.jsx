import { useForm } from "react-hook-form";
import { useContext } from "react";
import { SessionContext } from "../context/SessionContext";

const SessionForm = () => {
  const { addSession } = useContext(SessionContext);

  const {
    register,
    handleSubmit,
    reset
  } = useForm();

  const onSubmit = (data) => {
    addSession(data);
    reset();
  };

  return (
   <div className="con">
     <form onSubmit={handleSubmit(onSubmit)}>

      <input
        placeholder="Topic Name"
        {...register("topic", { required: true })}
      />

      <select {...register("subject")}>
        <option>DSA</option>
        <option>Web Dev</option>
        <option>DBMS</option>
        <option>OS</option>
        <option>Other</option>
      </select>

      <input
        type="number"
        placeholder="Duration"
        {...register("duration", { min: 10 })}
      />

      <select {...register("priority")}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <input
        type="date"
        {...register("date")}
      />

      <button type="submit">
        Add Session
      </button>

    </form>
   </div>
  );
};

export default SessionForm;