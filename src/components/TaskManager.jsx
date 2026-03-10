import React, { useState } from 'react'
import AddTask from './AddTask'
import TasksList from './TasksList'
import TasksCount from './TasksCount'

function TaskManager() {

  const [tasks,setTasks] = useState([])

  const addTask = (task) => {
    setTasks([...tasks,task])
  }

  const showTask = (id) =>{
    setTasks(tasks.map(t=>t.id===id?{...t,completed:!t.completed}:t))
  }
  return (
    <div className="min-h-screen bg-slate-100 p-10">
      <h1 className="text-4xl font-bold text-center mb-8" >Task Manager</h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 space-y-6">
          <AddTask addTask={addTask}/>
          <TasksList tasks={tasks} showTasks={showTask}/>
        </div>
        <TasksCount tasks={tasks}/>
      </div>
    </div>
  )
}

export default TaskManager