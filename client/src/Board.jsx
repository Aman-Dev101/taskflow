import { useEffect, useState } from "react";
import { DndContext, PointerSensor, useDraggable, useDroppable, useSensor, useSensors } from "@dnd-kit/core";
import { motion } from "motion/react";
import { api } from "./api";

const columns = [
  { id: "todo", title: "To Do", color: "border-sky-500" },
  { id: "in_progress", title: "In Progress", color: "border-amber-500" },
  { id: "done", title: "Done", color: "border-emerald-500" },
];
function Card({ task, onEdit, onDelete }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: task.id });
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.title);
  const style = transform
    ? { transform: `translate(${transform.x}px, ${transform.y}px)` }
    : undefined;

  function save(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onEdit(task.id, text);
    setEditing(false);
  }

  if (editing) {
    return (
      <form onSubmit={save} className="flex gap-2 rounded-lg bg-slate-800 p-3">
        <input autoFocus value={text} onChange={(e) => setText(e.target.value)}
          className="min-w-0 flex-1 rounded bg-slate-700 px-2" />
        <button>Save</button>
      </form>
    );
  }

  const stop = (e) => e.stopPropagation();

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}
      className={`touch-none cursor-grab ${isDragging ? "relative z-10" : ""}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: isDragging ? 1.05 : 1, rotate: isDragging ? 3 : 0 }}
        className="flex items-center gap-2 rounded-lg bg-slate-800 p-3 shadow"
      >
        <span className="flex-1">{task.title}</span>
        <div className="flex gap-2" onPointerDown={stop} onKeyDown={stop}>
          <button onClick={() => { setText(task.title); setEditing(true); }}>✏️</button>
          <button onClick={() => onDelete(task.id)}>🗑️</button>
        </div>
      </motion.div>
    </div>
  );
}

function Column({ column, tasks, onEdit, onDelete })  {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <div ref={setNodeRef}
      className={`min-h-64 space-y-3 rounded-xl border-t-4 p-4 transition-colors ${column.color} ${isOver ? "bg-indigo-950" : "bg-slate-900"}`}>
      <h2 className="font-semibold text-slate-300">{column.title} ({tasks.length})</h2>
          {tasks.map((t) => <Card key={t.id} task={t} onEdit={onEdit} onDelete={onDelete} />)}
    </div>
  );
}

export default function Board({ project, onBack }) {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));
  const base = `/api/projects/${project.id}/tasks`;

  useEffect(() => {
    api(base).then(setTasks).catch((err) => setError(err.message));
  }, [base]);

  async function addTask(e) {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const task = await api(base, { method: "POST", body: { title } });
      setTasks((list) => [...list, task]);
      setTitle("");
    } catch (err) {
      setError(err.message);
    }
  }

  async function onDragEnd({ active, over }) {
    const task = tasks.find((t) => t.id === active.id);
    if (!over || !task || task.status === over.id) return;

    const position = Math.max(0, ...tasks.filter((t) => t.status === over.id).map((t) => t.position)) + 1;
    const old = tasks;
    const moved = { ...task, status: over.id, position };
    setTasks([...tasks.filter((t) => t.id !== task.id), moved]);

    try {
      await api(`${base}/${task.id}`, { method: "PATCH", body: { status: over.id, position } });
    } catch (err) {
      setTasks(old);
      setError(err.message);
    }
  }
    async function editTask(id, newTitle) {
    try {
      const updated = await api(`${base}/${id}`, { method: "PATCH", body: { title: newTitle } });
      setTasks((list) => list.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteTask(id) {
    if (!window.confirm("Delete this task?")) return;
    try {
      await api(`${base}/${id}`, { method: "DELETE" });
      setTasks((list) => list.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="mx-auto max-w-5xl space-y-6">
        <button onClick={onBack} className="text-slate-400 hover:text-white">← Projects</button>
        <h1 className="text-2xl font-bold">{project.name}</h1>

        <form onSubmit={addTask} className="flex gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task"
            className="flex-1 rounded-lg bg-slate-900 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500" />
          <button className="rounded-lg bg-indigo-600 px-5 font-semibold">Add</button>
        </form>

        {error && <p className="text-red-400">{error}</p>}

        <DndContext sensors={sensors} onDragEnd={onDragEnd}>
          <div className="grid gap-4 md:grid-cols-3">
            {columns.map((c) => (
              <Column key={c.id} column={c} tasks={tasks.filter((t) => t.status === c.id)}
                onEdit={editTask} onDelete={deleteTask} />            ))}
          </div>
        </DndContext>
      </div>
    </div>
  );
}