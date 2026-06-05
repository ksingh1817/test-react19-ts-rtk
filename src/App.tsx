import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTask, clearAllTask, deleteTask, updateTask } from './rtk/TodoSlice';
import type { RootState } from './rtk/Store';
import './App.css'
 

function App() {
  const dispatch = useDispatch();
  const tasks = useSelector((state: RootState) => state.task); // array of tasks

  const initialFormData = {
    title: '',
    description: ''
  };
  const [formData, setFormData] = useState (initialFormData);
 
  // change handler for form inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }
  const handleSubmit = (e: React.FormEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const finalData = { id: Number(Date.now().toString()), title: formData.title, description: formData.description };
    //console.log(finalData);
  
    
    dispatch(addTask(finalData)); // Dispatch the addTask action with formData
    setFormData(initialFormData); // Clear the form after submission
  }


  // Update task (example: update description only)
  const handleUpdateTask = (id: number) => {
    dispatch(updateTask({ id, title:"Updated Title", description: 'Updated description!' }));
  };

  // Delete task
  const handleDeleteTask = (id: number) => {
    dispatch(deleteTask(id));
  };
  
  // Clear all tasks
  const handleClearAll = () => {
    dispatch(clearAllTask());
  };

  return (
    <>
          <div className="aaaa">
            <h1>Add New Task</h1>
            <label htmlFor="title">Title:</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="title" />
            <label htmlFor="description">Description:</label>
            <input type="text" name="description" value={formData.description} onChange={handleChange} placeholder="description" />
            <button onClick={handleSubmit}>Submit</button>
          </div>
         

        { tasks.length > 0 && (
         <div className="bbbb">
            <h1>
              View All Task
              <button onClick={handleClearAll}>Clear All</button>
            </h1>
            <ul>
            {tasks.map((task) => (
              <li key={task.id}>
                <h2>{task.title}</h2>
                <p>{task.description}</p>
                <button onClick={() => handleUpdateTask(Number(task.id))}>Update</button> 
                <button onClick={() => handleDeleteTask(Number(task.id))}>Delete</button>
              </li>
            ))}
            </ul>
          </div>
        )}
    </>
  )
}
export default App
