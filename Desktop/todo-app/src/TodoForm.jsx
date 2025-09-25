import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todoSlice'

export default function TodoForm() {
  const [title, setTitle] = useState("")
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()  // chặn reload trang
    if (!title.trim()) return
    dispatch(addTodo({ title, content: "" }))
    setTitle("")  // clear input sau khi thêm
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 mb-4">
      <input
        type="text"
        className="flex-1 border rounded-lg px-3 py-2"
        placeholder="Add new task and press Enter"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded-lg"
      >
        +
      </button>
    </form>
  )
}
