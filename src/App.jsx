import { useEffect, useState } from 'react'
import './App.css'
import  supabase  from './SupabaseClient.js'

function App() {
  const [newTask, setNewTask] = useState('')
  const [tasks, setTasks] = useState([])


  useEffect(() => {
    getTasks()
  }, [])

    /* LIST TASKS*/
    const getTasks = async () => {
      const { data, error } = await supabase
      .from('TodoList')
      .select('*')

      if (error) {
        console.log("Error obteniendo tareas", error)
      } else {
        setTasks(data)
      }
    }

  /*CREATE TASK*/
  const addTask = async () => {
    const task = {
      name: newTask,
      isCompleted: false,
    }

    /*SUBIRLO A SUPABASE*/
    const { data, error } = await supabase
    .from('TodoList')
    .insert([task])
    .select()
    .single()

    /*PARA MANIOBRAR DATOS EN EL PROYECTO*/
    if (error) {
      console.log("Error agregando tarea", error)
    } else {
     setTasks([...tasks, data])
     setNewTask('')
    }


  }

  /*DELETE TASK*/
  const deleteTask = async (id) => {
    const { error } = await supabase
    .from('TodoList')
    .delete()
    .eq('id', id)

      if (error) {
        console.log("Error eliminando tarea", error)
      } else {
       // getTasks()
        setTasks(tasks.filter((task) => task.id !== id))
      }
    }


  /*COMPLETE TASK*/
  const completeTask = async (id, isCompleted) => {
    const { error } = await supabase
      .from('TodoList')
      .update({ isCompleted: !isCompleted })
      .eq('id', id)

    if (error) {
      console.log("Error completando tarea", error)
    } else {
     // getTasks()
      setTasks(tasks.map((task) => {
        if (task.id === id) {
          task.isCompleted = !task.isCompleted
        }
        return task
      }))
    }
  }

  return (
    <>
      <h1>Todo List</h1>
      <div>
        <input type="text"
          placeholder='Agregar Tarea'
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button onClick={() => addTask()}>Agregar</button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span className={task.isCompleted ? 'completed' : ''}>{task.name}</span>
            <button onClick={() => deleteTask(task.id)}>Eliminar</button>
            <button onClick={() => completeTask(task.id, task.isCompleted)}>
                {task.isCompleted ? 'Completada' : 'Incompleta'}
              </button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
