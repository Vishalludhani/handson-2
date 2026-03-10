import React, { useState } from 'react'

function AddTask({ addTask }) {
    let [task, setTask] = useState("")
    let [priority, setPriority] = useState("low")

    const handleTasks = () => {
        addTask({
            id: Date.now(),
            text: task,
            priority: priority,
            completed: false
        })
        setTask("")
    }

    return (
        <div className='bg-white p-6 rounded-xl shadow'>
            <h2 className="text-lg font-semibold mb-4">Add New Task</h2>
            <div className="flex gap-3">
                <input type="text" placeholder='Enter Task...' value={task} onChange={(e)=>setTask(e.target.value)} className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"/>
                <select value={priority} onChange={(e)=>setPriority(e.target.value)}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>
                <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg" onClick={handleTasks}>
                    Add
                </button>
            </div>
        </div>
    )
}

export default AddTask