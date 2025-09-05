import { useState } from 'react';

export default function TaskForm({addTask}) {
    const [textValue, setValue] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        // remove spaces
        if (textValue.trim()) {
            addTask(textValue);
            console.log("Added task", textValue);
            setValue("");  // clearing input field
        }
    }

    return <>
        <form onSubmit={handleSubmit} className="add-task-action">
            <input 
                type="text" 
                name="task"
                value={textValue}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Add a task" 
                className="add-task-input"/>
            <button type="submit" className="add-task-btn">Add</button>
        </form>
    </>
}