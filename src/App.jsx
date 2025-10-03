import './App.css'
import {useState} from 'react';

function App() {
const [todo,setTodo]=useState("")
const [todos,setTodos]=useState([])

  return (
    <>
      <div className="app">
      <div className="mainHeading">
        <h1>TODO-LIST</h1>
      </div>
      <div className="subHeading">
        <br />
        <h2>Welcome back</h2>
      </div>
      <div className="input">
        <input value={todo} onChange={(e)=>setTodo(e.target.value)} type="text" placeholder="Add item..." />
        <i onClick={()=>{
          let newTask=todo.trim("")
          if(newTask===""){
            alert("pls enter a task")
            return
          }
          const duplicate=todos.some((obj)=>obj.text.toLowerCase()===newTask.toLowerCase())
          if(duplicate){
            alert("Task already added")
            return
          }
          setTodos([...todos,{id:Date.now(),text:todo,status:false}])
          setTodo("")
          }} 
          className="fas fa-plus"></i>
      </div>
      <div className="todos">
      {
        todos.map((obj)=>{

          return (
              <div className="todo" key={obj.id}>
                <div className="left">
                  <input onChange={(e)=>{
                    setTodos(todos.filter((obj2)=>{
                      if(obj.id===obj2.id){
                        obj2.status=e.target.checked
                      }
                      return obj2
                    }))
                  }} type="checkbox" name="" id="" /> 
                    <p style={{textDecoration : obj.status?"line-through":"none"}}>{obj.text}</p>
                  </div>
                <div className="right">
                  <i onClick={()=>{
                    setTodos(todos.filter((obj2)=>obj2.id!==obj.id))
                  }} className="fas fa-times"></i>
                </div>
              </div>
          )
        })
      }
    </div>
    </div>
    </>
  )
}

export default App
