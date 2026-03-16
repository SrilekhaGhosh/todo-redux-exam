import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateTodo } from './features/TodoSlice'

export default function UpdateModal  ({todoToEdit,cancelEdit,currentContent,currentTitle})  {

    const[newTitle,setNewTitle]=useState(currentTitle)
     const[newContent,setNewContent]=useState(currentContent)
       const dispatch=useDispatch()

   const handleSubmit=(e)=>{
    e.preventDefault()
      dispatch(updateTodo({
        id:todoToEdit.id,
        title:newTitle,
        content:newContent

      }))
      cancelEdit()
      


   }
 return (
 <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 w-80">

        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Edit Todo
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            className="w-full p-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
           <input
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            className="w-full p-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={cancelEdit}
              className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
            >
              Save
            </button>

          </div>

        </form>

      </div>
    // </div>
  )
}