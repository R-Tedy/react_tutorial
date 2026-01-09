import React, { useEffect, useState } from 'react'

// const savedTasks = [
//   {
//     id: 1,
//     completed: false,
//     task: "Eat two bananas before bed"
//   },
//   {
//     id: 2,
//     completed: false,
//     task: "Play soccer with bro"
//   },
//   {
//     id: 3,
//     completed: false,
//     task: "Go harvest sweet potatoes"
//   },
//   {
//     id: 4,
//     completed: false,
//     task: "Read a novel"
//   },
//   {
//     id: 5,
//     completed: false,
//     task: "Play the guitar"
//   },
// ]


const TaskItem = ({task, complete, id, toggleComplete, deleteTask}) => {
  return (
    <li className='flex flex-col gap-2 items-center justify-center p-2 border-b border-amber-300 rounded-md shadow-xs shadow-amber-200'>
      <span className={`${complete ? "line-through" : ""}`}>{task}</span>

      <div className='flex gap-2'>
        <button className='font-medium text-sm py-1 px-4 bg-green-400 hover:bg-green-400/80 cursor-pointer rounded-md shadow-green-300 shadow-md' onClick={() => toggleComplete(id)}>{complete ? "Undo" : "Complete"}</button>

        <button className='font-medium text-sm py-1 px-4 bg-red-400 hover:bg-red-400/80 cursor-pointer rounded-md shadow-red-300 shadow-md' onClick={() => deleteTask(id)}>Delete</button>
      </div>
    </li>
  )
}

const App = () => {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState( () => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
    }
  );

  useEffect(() => {
   localStorage.setItem("todos", JSON.stringify(todos)); 
  }, [todos]);

  const addTodo = () => {
    if (task.trim() !== "") {
      setTodos([...todos, {id:Date.now(), completed: false, text: task}])
    };
    setTask("");
  }

  const handleEnter = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  }

  const deleteTask = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => todo.id === id ? {...todo, completed : !todo.completed} : todo));
  }

  const clearTasks = () => setTodos([]);

  return (
    <main className='m-4 flex items-center justify-center'>
      <section className='w-full p-2 flex items-center justify-between flex-col gap-2'>
        <h1 className='capitalize font-bold'>to do list</h1>
        <div className='w-full my-2 md:w-11/12 lg:h-6/12 rounded-md flex justify-between gap-1'>
          <input type="text" name='to-do' id='to-do'  className='p-2 text-lg w-11/12 focus:outline-none focus:ring-0 focus:border-b' placeholder='Input to do item ...' value={task} onChange={(e) => setTask(e.target.value)} onKeyDown={handleEnter}/>
          
          <button className='w-1/12 font-bold text-2xl cursor-pointer rounded-md shadow-md shadow-gray-300' onClick={addTodo}>+</button>
        </div>
        <button  className='font-medium py-2 my-2 px-4 bg-red-400 hover:bg-red-400/80 cursor-pointer rounded-md shadow-red-300 shadow-md' onClick={clearTasks}>Clear tasks</button>
        <ul className='grid grid-cols-1 w-full md:grid-cols-2 lg:grid-cols-3 gap-8 p-2'>                      
          {todos.map((task) => (
            <TaskItem 
              key={task.id} 
              id={task.id}
              task={task.text} 
              complete={task.completed}
              toggleComplete={toggleComplete}
              deleteTask={deleteTask}
            />
          ))}
        </ul>
      </section>
    </main>
  )
}

export default App