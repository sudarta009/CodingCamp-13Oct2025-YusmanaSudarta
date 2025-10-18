document.addEventListener("DOMContentLoaded", () => {
  const taskInput = document.getElementById("task-input");
  const dueDateInput = document.getElementById("due-date-input");
  const addTaskBtn = document.getElementById("add-task-btn");
  const taskList = document.getElementById("task-list");
  const deleteAllBtn = document.getElementById("delete-all-btn");

  // Load tasks from local storage
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  const saveTasks = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  };

  const renderTasks = () => {
    taskList.innerHTML = ""; // Clear the existing list

    if (tasks.length === 0) {
      taskList.innerHTML = `
                <tr class="empty-row">
                    <td colspan="4">No task found</td>
                </tr>`;
      return;
    }

    tasks.forEach((task, index) => {
      const taskRow = document.createElement("tr");
      taskRow.classList.add("task-item");

      const isCompleted = task.completed ? "completed" : "";
      const statusText = task.completed ? "Completed" : "Pending";
      const statusClass = task.completed ? "completed" : "pending";

      taskRow.innerHTML = `
                <td class="task-name ${isCompleted}">${task.name}</td>
                <td>${task.dueDate || "No date"}</td>
                <td><button class="status-btn ${statusClass}">${statusText}</button></td>
                <td>
                    <button class="action-btn complete-btn">✔️</button>
                    <button class="action-btn delete-btn">❌</button>
                </td>
            `;

      // Add event listeners for buttons in this row
      taskRow
        .querySelector(".complete-btn")
        .addEventListener("click", () => toggleComplete(index));
      taskRow
        .querySelector(".delete-btn")
        .addEventListener("click", () => deleteTask(index));
      taskRow
        .querySelector(".status-btn")
        .addEventListener("click", () => toggleComplete(index));

      taskList.appendChild(taskRow);
    });
  };

  const addTask = () => {
    const taskName = taskInput.value.trim();
    const dueDate = dueDateInput.value;

    if (taskName === "") {
      alert("Please enter a task name.");
      return;
    }

    tasks.push({ name: taskName, dueDate: dueDate, completed: false });
    saveTasks();
    renderTasks();

    taskInput.value = "";
    dueDateInput.value = "";
  };

  const toggleComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  };

  const deleteTask = (index) => {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  };

  const deleteAllTasks = () => {
    if (confirm("Are you sure you want to delete all tasks?")) {
      tasks = [];
      saveTasks();
      renderTasks();
    }
  };

  // Event Listeners
  addTaskBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  });
  deleteAllBtn.addEventListener("click", deleteAllTasks);

  // Initial render
  renderTasks();
});
