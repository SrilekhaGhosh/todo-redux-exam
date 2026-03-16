




import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from './features/TodoSlice'

const TodoForm = () => {

  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  const dispatch = useDispatch()

  const handleAdd = () => {
    const newTodo = {
      id: Date.now(),
      title: title,
      content: content,
      complete: false
    }

    if (!title.trim()) return;

    dispatch(addTodo(newTodo))
    setTitle("")
    setContent("")
  }

  return (
    <div className="w-full flex justify-center mt-6 px-4">

      <div className="flex flex-col md:flex-row gap-3 w-full max-w-3xl">

        <input
          className="outline-none border p-2 rounded-md w-full"
          type="text"
          value={title}
          placeholder="Enter a title"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="outline-none border p-2 rounded-md w-full "
          value={content}
          placeholder="Enter content here"
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-white-600"
          onClick={handleAdd}
        >
          ADD
        </button>

      </div>

    </div>
  )
}

export default TodoForm
