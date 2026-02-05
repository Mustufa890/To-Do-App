import React, { useState } from 'react'

const Task = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if(!todo) return;
    setTodos([...todos,todo]);
    setTodo("");
    };
    
    const deleteTodo = (index) => {
    setTodos(todos.filter((_,i) => i !== index));
    };

  return (
   <>
   
    <h3 className='text-center  mt-11 font-bold text-5xl'>TO-DO-APP📝</h3>
   
   <div className=' flex justify-center mt-16'>
     <input value={todo} className='bg-green-200 max-w-4/12 h-11 rounded-2xl '
     onChange={(e) => setTodo(e.target.value)}  
     placeholder='Create Task' />
     <button onClick={addTodo} className='bg-black w-38 h-10 text-white rounded-3xl ml-2.5 '>ADD</button>
     </div>
     <br /><br />
     <div className='flex justify-center'>
     <ul>
    {todos.map((i,index) =>(
    <li>
      <br />
    <span className='font-bold text-2xl'>{i}</span>
    
    <button className='bg-red-800 rounded-3xl w-38 h-9 text-white ml-44' onClick={() => deleteTodo(index)}>Delete</button>
    </li>  
    ))}
     </ul>
   </div>
   
   </>

  )
}

export default Task