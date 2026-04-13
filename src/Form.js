import { useState } from "react";

function Form(props) {
  let [value, setValue] = useState("");
  let { addTask } = props;

  let sendSubmit = e => {
    e.preventDefault();

    if (value.trim() === "") return; // защита от пустых задач

    addTask(value);
    setValue("");
  };

  return (
    <div>
      <form onSubmit={sendSubmit}>
        <input 
          type="text"
          className="input"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder="Введите задачу..."
        />
      </form>
    </div>
  );
}

export default Form;