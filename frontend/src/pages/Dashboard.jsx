import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title) return;
    await API.post("/tasks", { title });
    setTitle("");
    fetchTasks();
  };

  const updateTask = async () => {
    if (!title) return;
    await API.put(`/tasks/${editId}`, { title });
    setEditId(null);
    setTitle("");
    fetchTasks();
  };

  const delTask = async (id) => {
    await API.delete(`/tasks/${id}`);
    fetchTasks();
  };

  const filtered = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-100 p-4 md:p-10">
        <div className="max-w-2xl mx-auto bg-white p-5 rounded shadow">

          <h2 className="text-xl font-bold mb-4 text-center">My Tasks</h2>

          {/* Search */}
          <input
            className="border p-1 w-64 mb-4 rounded "
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* Add / Update */}
          <div className="flex flex-col md:flex-row gap-2 mb-4">
            <div className="font-bold">Add Task</div>
            <input
              className="border p-2 flex-1 rounded"
              placeholder="Enter task..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            {editId ? (
              <button
                onClick={updateTask}
                className="bg-green-500 text-white px-4 py-2 rounded"
              >
                Update
              </button>
            ) : (
              <button
                onClick={addTask}
                className="bg-blue-500 text-white px-4 py-2 rounded"
              >
                Add
              </button>
            )}
          </div>

          {/* Task List */}
          {filtered.length === 0 && (
            <p className="text-center text-gray-500">No tasks found</p>
          )}

          {filtered.map((t) => (
            <div
              key={t._id}
              className="border p-3 mb-2 rounded flex justify-between items-center"
            >
              <span>{t.title}</span>

              <div className="space-x-2">
                <button
                  onClick={() => {
                    setEditId(t._id);
                    setTitle(t.title);
                  }}
                  className="text-blue-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => delTask(t._id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}

        </div>
      </div>
    </>
  );
}