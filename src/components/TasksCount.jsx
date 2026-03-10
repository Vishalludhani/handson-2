import React from 'react'

function TasksCount({tasks}) {
  const completed = tasks.filter(t=>t.completed).length
  
  return (
    <div className="bg-white p-6 rounded-xl shadow h-fit">
      <h2 className="text-lg font-semibold mb-4">Task Summary</h2>
      <p className="mb-2">
        Total Tasks: <span>{tasks.length}</span>
      </p>

      <p className="mb-2 text-green-600">
        Completed: {completed}
      </p>

      <p className="text-red-500">
        Pending: {tasks.length-completed}
      </p>
    </div>
  )
}

export default TasksCount