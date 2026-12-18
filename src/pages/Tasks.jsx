import "../Tasks.css";
import { useSelector } from "react-redux";
import { useState, useEffect } from "react";
function Tasks() {
  const loggedInUser = useSelector((state) => state.loggedInUser);
  const taskKey = `tasks_${loggedInUser?.email}`;
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem(taskKey);

    if (savedTasks !== null) {
      return JSON.parse(savedTasks);
    }

    // Preserve tasks from your previous shared storage
    const oldTasks = JSON.parse(localStorage.getItem("tasks") || "null");

    if (oldTasks !== null) {
      return oldTasks;
    }

    return [
      {
        id: 1,
        title: "Complete Java assignment",
        date: "20 December 2026",
        priority: "High",
        completed: false,
      },
      {
        id: 2,
        title: "Prepare project documentation",
        date: "22 December 2026",
        priority: "Medium",
        completed: false,
      },
      {
        id: 3,
        title: "Practice coding problems",
        date: "24 December 2026",
        priority: "Low",
        completed: true,
      },
    ];
  });
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    priority: "Medium",
  });

  useEffect(() => {
    localStorage.setItem(taskKey, JSON.stringify(tasks));
  }, [tasks, taskKey]);

  const handleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id == id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  // Open Add Task form
  const openAddForm = () => {
    setEditingId(null);
    setFormData({
      title: "",
      date: "",
      priority: "Medium",
    });
    setShowForm(true);
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Add or Update Task
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId !== null) {
      setTasks(
        tasks.map((task) =>
          task.id === editingId ? { ...task, ...formData } : task,
        ),
      );
    } else {
      const newTask = {
        id: Date.now(),
        ...formData,
        completed: false,
      };

      setTasks([...tasks, newTask]);
    }

    setShowForm(false);
    setEditingId(null);
  };

  // Edit Task
  const handleEdit = (task) => {
    setEditingId(task.id);

    setFormData({
      title: task.title,
      date: task.date,
      priority: task.priority,
    });

    setShowForm(true);
  };

  // Delete Task
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (confirmDelete) {
      setTasks(tasks.filter((task) => task.id !== id));
    }
  };

  // Task statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter((task) => task.completed).length;

  const pendingTasks = totalTasks - completedTasks;

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Pending") return !task.completed;

    if (filter === "Completed") return task.completed;

    return true;
  });
  return (
    <div
      style={{
        backgroundColor: "#fff",
        minHeight: "100vh",
        padding: "25px",
        borderRadius: "12px",
      }}
    >
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
        {" "}
        <h3 className="fw-bold">My Tasks</h3>
        <button className="btn add-task-btn" onClick={openAddForm}>
          + AddTask
        </button>
        {/* Add / Edit Form */}
        {showForm && (
          <div className="task-modal-overlay">
            <div className="task-form">
              <h5 className="fw-bold mb-3">
                {editingId !== null ? "Edit Task" : "Add New Task"}
              </h5>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Task Title</label>

                  <input
                    type="text"
                    name="title"
                    className="form-control"
                    placeholder="Enter task title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Due Date</label>

                  <input
                    type="text"
                    name="date"
                    className="form-control"
                    placeholder="Example: 25 December 2026"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Priority</label>

                  <select
                    name="priority"
                    className="form-select"
                    value={formData.priority}
                    onChange={handleChange}
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>

                <button type="submit" className="btn add-task-btn me-2">
                  {editingId !== null ? "Update Task" : "Save Task"}
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
              </form>
            </div>
          </div>
        )}
      </div>

      <div className="d-flex mt-4 mb-4 flex-wrap gap-2">
        {" "}
        <button
          className={`btn task-filter ${filter === "All" ? "active" : ""}`}
          onClick={() => setFilter("All")}
        >
          All ({totalTasks})
        </button>
        <button
          className={`btn task-filter ${filter === "Pending" ? "active" : ""}`}
          onClick={() => setFilter("Pending")}
        >
          Pending ({pendingTasks})
        </button>
        <button
          className={`btn task-filter ${filter === "Completed" ? "active" : ""}`}
          onClick={() => setFilter("Completed")}
        >
          Completed ({completedTasks})
        </button>
      </div>

      <div>
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className="task-row d-flex justify-content-between align-items-center flex-wrap gap-3"
          >
            <div className="d-flex align-items-center gap-3">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleComplete(task.id)}
              />
              <span
                style={{
                  textDecoration: task.completed ? "line-through" : "none",
                  color: task.completed ? "grey" : "black",
                }}
              >
                {task.title}
              </span>
            </div>
            <div className={`category priority-${task.priority.toLowerCase()}`}>
              {task.priority}
            </div>{" "}
            <div className="task-date d-flex align-items-center gap-2">
              {" "}
              <i className="fa-solid fa-calendar-days"></i>
              <span> {task.date}</span>
            </div>
            <div className="d-flex align-items-center gap-3">
              <i
                className="fa-solid fa-pencil edit-icon"
                title="Edit Task"
                onClick={() => handleEdit(task)}
              ></i>
              <i
                className="fa-solid fa-trash-can delete-icon"
                title="Delete Task"
                onClick={() => handleDelete(task.id)}
              ></i>
            </div>
          </div>
        ))}

        {filteredTasks.length === 0 && (
          <div className="text-center mt-5">
            <i className="fa-solid fa-clipboard-list fa-2x text-muted"></i>
            <h5 className="mt-3">No tasks found!</h5>
            <p className="text-muted">Add a new task or change your filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Tasks;
