import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTodo, toggleStatus, deleteTodo } from './todoSlice'

function App() {
  const [task, setTask] = useState('')
  const dispatch = useDispatch()
  const todos = useSelector(state => state.todos)

  const handleAdd = () => {
    if (task.trim() === '') return
    dispatch(addTodo({ title: task, content: '' }))
    setTask('')
  }

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc muốn xoá task này?')) {
      dispatch(deleteTodo(id))
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: '50px auto', textAlign: 'center' }}>
      <h2>Your To Do</h2>
      <div>
        <input
          type="text"
          value={task}
          placeholder="Add new task"
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleAdd}>+</button>
      </div>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {todos.map(t => (
          <li key={t.id} style={{ display: 'flex', alignItems: 'center', margin: '10px 0' }}>
            <input
              type="checkbox"
              checked={t.status}
              onChange={() => dispatch(toggleStatus(t.id))}
            />
            <span style={{
              flex: 1,
              marginLeft: 10,
              textDecoration: t.status ? 'line-through' : 'none'
            }}>
              {t.title}
            </span>
            <button onClick={() => handleDelete(t.id)}>x</button>
          </li>
        ))}
      </ul>
      <p>Your remaining todos: {todos.filter(t => !t.status).length}</p>
    </div>
  )
}

export default App
