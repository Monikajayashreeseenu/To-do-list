let pending = [];
let completed = [];

function addTask() {
  const title = document.getElementById("title").value.trim();
  const desc = document.getElementById("desc").value.trim();

  if (!title || !desc) {
    alert("Please fill out all fields");
    return;
  }

  pending.push({
    id: Date.now(),
    title,
    desc,
    added: new Date().toLocaleString()
  });

  document.getElementById("title").value = "";
  document.getElementById("desc").value = "";

  render();
}

function render() {
  const p = document.getElementById("pendingTasks");
  const c = document.getElementById("completedTasks");

  p.innerHTML = "";
  c.innerHTML = "";

  pending.forEach(t => {
    p.innerHTML += `
      <div class="task">
        <div>${t.title}</div>
        <div>${t.desc}</div>
        <div>
          <button class="complete" onclick="completeTask(${t.id})">✔</button>
          <button class="edit" onclick="editTask(${t.id}, false)">✎</button>
          <button class="delete" onclick="deleteTask(${t.id}, false)">X</button>
        </div>
      </div>`;
  });

  completed.forEach(t => {
    c.innerHTML += `
      <div class="task">
        <div>${t.title}</div>
        <div>${t.desc}</div>
        <div>
          <button class="edit" onclick="editTask(${t.id}, true)">✎</button>
          <button class="delete" onclick="deleteTask(${t.id}, true)">X</button>
        </div>
      </div>`;
  });
}

function completeTask(id) {
  const index = pending.findIndex(t => t.id === id);
  const task = pending.splice(index, 1)[0];
  task.completed = new Date().toLocaleString();
  completed.push(task);
  render();
}

function deleteTask(id, done) {
  if (done) {
    completed = completed.filter(t => t.id !== id);
  } else {
    pending = pending.filter(t => t.id !== id);
  }
  render();
}

function editTask(id, done) {
  const list = done ? completed : pending;
  const task = list.find(t => t.id === id);

  const newTitle = prompt("Edit Title", task.title);
  const newDesc = prompt("Edit Description", task.desc);

  if (newTitle && newDesc) {
    task.title = newTitle;
    task.desc = newDesc;
    render();
  }
}
