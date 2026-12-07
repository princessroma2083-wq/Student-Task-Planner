// Student Task Planner - JavaScript and jQuery

// JavaScript task data is stored in an array (no database).
let tasks = [];
let currentFilter = "all";
let nextTaskId = 1;

// Function 1: create a task object (uses parameters).
function createTask(title, category) {
  return {
    id: nextTaskId++,
    title: title,
    category: category,
    completed: false
  };
}

// Function 2: calculate completed task percentage (returns a value).
function getCompletionPercentage() {
  if (tasks.length === 0) return 0;
  const completedTasks = tasks.filter(function(task) {
    return task.completed;
  }).length;
  return Math.round((completedTasks / tasks.length) * 100);
}

// Function 3: update the summary cards and progress bar.
function updateSummary() {
  const completedTasks = tasks.filter(task => task.completed).length;
  const percentage = getCompletionPercentage();

  $("#totalCount").text(tasks.length);
  $("#completedCount").text(completedTasks);
  $("#remainingCount").text(tasks.length - completedTasks);
  $("#progressText").text(percentage + "% completed");
  $("#progressBar").css("width", percentage + "%").text(percentage + "%");
}

// Function 4: draw visible tasks using jQuery append and remove.
function renderTasks() {
  const searchText = $("#searchInput").val().toLowerCase();
  $("#taskList").children().remove();

  const visibleTasks = tasks.filter(function(task) {
    const matchesSearch = task.title.toLowerCase().includes(searchText) ||
                          task.category.toLowerCase().includes(searchText);
    const matchesFilter = currentFilter === "all" ||
      (currentFilter === "active" && !task.completed) ||
      (currentFilter === "completed" && task.completed);
    return matchesSearch && matchesFilter;
  });

  visibleTasks.forEach(function(task) {
    const checked = task.completed ? "checked" : "";
    const titleClass = task.completed ? "completed" : "";
    const item = `
      <li class="list-group-item" data-task-id="${task.id}">
        <input class="form-check-input task-check" type="checkbox"
               aria-label="Mark ${task.title} complete" ${checked}>
        <span class="task-title ${titleClass}">${escapeHTML(task.title)}</span>
        <span class="badge bg-info text-dark task-category">${escapeHTML(task.category)}</span>
        <button class="btn btn-sm btn-outline-danger delete-task" type="button">Delete</button>
      </li>`;
    $("#taskList").append(item);
    $("#taskList li:last").hide().fadeIn(250);
  });

  if (visibleTasks.length === 0) {
    $("#emptyMessage").text(tasks.length === 0 ? "No tasks yet. Add your first task!" : "No matching tasks found.").fadeIn(150);
  } else {
    $("#emptyMessage").hide();
  }
  updateSummary();
}

// Keep user-entered text from being treated as HTML.
function escapeHTML(value) {
  return $("<div>").text(value).html();
}

// Event 1: task form submit.
$("#taskForm").on("submit", function(event) {
  event.preventDefault();
  const title = $("#taskInput").val().trim();
  const category = $("#taskCategory").val();

  if (title === "") {
    $("#taskInput").addClass("is-invalid");
    return;
  }

  $("#taskInput").removeClass("is-invalid");
  tasks.push(createTask(title, category));
  $("#taskInput").val("");
  renderTasks();
});

// Event 2: delegated click for deleting tasks.
$("#taskList").on("click", ".delete-task", function() {
  const taskId = Number($(this).closest("li").attr("data-task-id"));
  tasks = tasks.filter(task => task.id !== taskId);
  $(this).closest("li").fadeOut(200, function() {
    renderTasks();
  });
});

// Event 3: delegated change for completing tasks.
$("#taskList").on("change", ".task-check", function() {
  const taskId = Number($(this).closest("li").attr("data-task-id"));
  const selectedTask = tasks.find(task => task.id === taskId);
  if (selectedTask) selectedTask.completed = $(this).prop("checked");
  renderTasks();
});

// Event 4: input event provides live search.
$("#searchInput").on("input", function() {
  renderTasks();
});

// Event 5: filter buttons.
$(".filter-btn").on("click", function() {
  currentFilter = $(this).attr("data-filter");
  $(".filter-btn").removeClass("active");
  $(this).addClass("active");
  renderTasks();
});

// Event 6: clear all completed tasks.
$("#clearCompleted").on("click", function() {
  tasks = tasks.filter(task => !task.completed);
  renderTasks();
});

// jQuery document ready and additional effects.
$(document).ready(function() {
  // Tag selector: animate the hero heading.
  $("header h1").hide().fadeIn(700);

  // Class selector: slide the About section details.
  $(".about-section p").hide();
  $(".about-section h2").on("click", function() {
    $(".about-section p").slideToggle();
  });

  // ID selector and attribute change: update the help link target.
  $("#helpButton").attr("title", "Open instructions for the task planner");

  // Attribute selector: give the navbar links a smooth visual hover effect.
  $('a[href^="#"]').on("mouseover", function() {
    $(this).animate({ opacity: 0.7 }, 100);
  }).on("mouseout", function() {
    $(this).animate({ opacity: 1 }, 100);
  });

  // Open Bootstrap modal.
  $("#helpButton").on("click", function() {
    const helpModal = new bootstrap.Modal(document.getElementById("helpModal"));
    helpModal.show();
  });

  renderTasks();
});

// Account form validation (JavaScript).
document.getElementById("accountForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim();
  const password = document.getElementById("studentPassword").value;
  const message = document.getElementById("formMessage");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name === "" || email === "" || password === "") {
    message.textContent = "Please fill in all fields.";
    return;
  }
  if (!emailPattern.test(email)) {
    message.textContent = "Please enter a valid email address.";
    return;
  }
  if (password.length < 6) {
    message.textContent = "Password must be at least 6 characters.";
    return;
  }

  message.style.color = "green";
  message.textContent = "Account form submitted successfully (demo only).";
});

// Use the tag selector in jQuery and update page behavior with a property.
$(document).ready(function() {
  $("#studentPassword").prop("minLength", 6);
});
