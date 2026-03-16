
import React from 'react'
import {  useSelector } from 'react-redux'


const TodoList = ({handleDel,handleEdit}) => {

  const todos = useSelector(state => state.todos)
 

  return (
    <div className="flex flex-col gap-4 p-4 max-w-xl mx-auto ">

      {todos.map(todo => (
        <div
          className="flex justify-between items-center border p-3 rounded shadow-sm overflow-y-auto"
          key={todo.id}
        >
         <div>
  <h3 >
    {todo.title}
  </h3>

  <p >
    {todo.content}
  </p>
</div>

          <div className="flex gap-2">
                      

            <button
              onClick={()=>handleDel(todo.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Del
            </button>

            <button
              onClick={()=>handleEdit(todo)}
              className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
            >
              Edit
            </button>
          </div>
        </div>
      ))}

    </div>
  )
}

export default TodoList
