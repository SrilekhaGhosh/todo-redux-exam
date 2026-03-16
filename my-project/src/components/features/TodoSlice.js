import { createSlice } from "@reduxjs/toolkit"
import data from "../../todos.json"
  

  const todoSlice=createSlice({
      name:"todos",
      initialState:data,
      reducers:{

   addTodo:(state,action)=>{
    state.push(action.payload)
   },

   deleteTodo:(state,action)=>{
       return state.filter((todo)=>todo.id!==action.payload)
   },


 updateTodo: (state, action) => {
      const { id, title,content } = action.payload
      const todo = state.find(t => t.id === id)

      if (todo) {
        todo.title = title
        todo.content=content
      }

      localStorage.setItem("todos", JSON.stringify(state))
    },

      }

  })


  export const{addTodo,deleteTodo,updateTodo}=todoSlice.actions
  export default todoSlice.reducer


