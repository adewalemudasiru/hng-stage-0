function updateTodoStatus() {
  const checkbox = document.getElementById("status-checkbox");
  const statusBadge = document.getElementById("status-badge");
  const title = document.getElementById("todo-title");

  if (checkbox.checked) {
    statusBadge.textContent = "Done";
    statusBadge.classList.remove("badge-progress");
    statusBadge.classList.add("badge-done");
    statusBadge.setAttribute("aria-label", "Status: Done");
    title.classList.add("heading");
  } else {
    statusBadge.textContent = "In Progress";
    statusBadge.classList.remove("badge-done");
    statusBadge.classList.add("badge-progress");
    statusBadge.setAttribute("aria-label", "Status: In Progress");
    title.classList.remove("heading");
  }
}

// const dueDate = new Date("2026-04-16T18:00:00Z");

// function updateTimeRemaining() {}
