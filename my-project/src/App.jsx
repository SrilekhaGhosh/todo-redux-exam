import { useState } from 'react'

import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import { useDispatch } from 'react-redux'
import { deleteTodo } from './components/features/TodoSlice'
import DelModal from './components/DelModal'
import UpdateModal from './components/UpdateModal'

function App() {
     const[showDelModel,setShowDelModel]=useState(false)
      const[todoToDelete,setTodoToDelete]=useState(null)
       const[showEditModel,setShowEditModel]=useState(false)
      const[todoToEdit,setTodoToEdit]=useState(null)
     const dispatch=useDispatch()




    const handleDel=(id)=>{
    setShowDelModel(true)
    setTodoToDelete(id)
    }


    const confirmDel=()=>{
dispatch(deleteTodo(todoToDelete))
setShowDelModel(false)
setTodoToDelete(null)
    }


    const cancelDel=()=>{
      setShowDelModel(false)
      setTodoToDelete(null)
    }


    const handleEdit=(todo)=>{
      setShowEditModel(true)
      setTodoToEdit(todo)

    }


    const cancelEdit=()=>{
      setShowEditModel(false)
      setTodoToEdit(null)
    }

  return (
    <>
      <div>
        <h2 className='flex items-center justify-center text-3xl  semibold py-4'>TODO APP</h2>
        <TodoForm/>
        <TodoList  handleDel={handleDel} handleEdit={handleEdit}/>
        {showDelModel && <DelModal   confirmDel={confirmDel} cancelDel={cancelDel}/>}
        {showEditModel && <UpdateModal    todoToEdit={todoToEdit} currentTitle={todoToEdit.title}  currentContent={todoToEdit.content}  cancelEdit={cancelEdit}  />}

      </div>



    </>
  )
}

export default App
