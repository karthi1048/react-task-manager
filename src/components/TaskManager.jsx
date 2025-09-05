import { useState } from 'react';
import TaskForm from './TaskForm';
import './task.css';
import TaskList from './TaskList';

export default function TaskManager() {
    const [tasks, setTasks] = useState([]);

    const addTask = (text) => {
        // now() method is used to get creation time in milliseconds as unique ID
        const newTask = { id:Date.now(), text, completed: false };
        setTasks([...tasks, newTask]);   //using spread operator to append new task to already existing task
    }

    const toggleTask = (id) => {
        setTasks(tasks.map((task) => {
            // if the task's id equal to id were we are going to toggle the task, then
            // copy the id & text, toggle 'completed',  else no change
            return task.id == id ? { ...task, completed: !task.completed} : task
        }))
    }

    const deleteTask = (id) => {
        const filteredTasks = tasks.filter((task) => {
            // getting only the tasks, we have not selected & updating to setTasks
            return task['id'] !== id 
        });
        setTasks(filteredTasks);
    }

    return <>
        <h1>Task Manger</h1>
        <p>Start adding your tasks below</p>
        <TaskForm addTask={addTask}/>
        <TaskList tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask}/>
        <p>Tasks: {tasks.length}</p>
    </>
}