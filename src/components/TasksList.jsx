import React from 'react'

function TasksList({ tasks, showTasks }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-4">Tasks</h2>
      {
        tasks.length === 0 ? (<p className="text-gray-500">No Tasks Yet..</p>) : (
          <ul className="space-y-3">
            {
              tasks.map((task) => {
                let priorityColor = ""

                if (task.priority === "Low") priorityColor = "bg-green-100"
                if (task.priority === "Medium") priorityColor = "bg-yellow-100"
                if (task.priority === "High") priorityColor = "bg-red-100"

                return(
                  <li key={task.id} className={`flex justify-between items-center p-3 rounded-lg ${priorityColor}`}>
                      <span className={task.completed ? "line-through text-gray-500" : ""}>{task.text}</span>
                      <button className="text-sm bg-indigo-500 text-white px-3 py-1 rounded" onClick={()=>showTasks(task.id)}>{task.completed?"Undo":"Done"}</button>
                  </li>
                )
              })
            }
          </ul>
        )
      }
    </div>
  )
}

export default TasksList