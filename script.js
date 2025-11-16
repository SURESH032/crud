const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable").querySelector("tbody");

let students = [];
let editIndex = null;

// CREATE or UPDATE
studentForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const student = {
    regno: document.getElementById("regno").value,
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    dept: document.getElementById("dept").value,
    branch: document.getElementById("branch").value,
    college: document.getElementById("college").value
  };

  if (editIndex === null) {
    // Create
    students.push(student);
  } else {
    // Update
    students[editIndex] = student;
    editIndex = null;
  }

  studentForm.reset();
  renderTable();
});

// READ
function renderTable() {
  studentTable.innerHTML = "";
  students.forEach((student, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${student.regno}</td>
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.dept}</td>
      <td>${student.branch}</td>
      <td>${student.college}</td>
      <td>
        <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;
    studentTable.appendChild(row);
  });
}

// UPDATE
function editStudent(index) {
  const student = students[index];
  document.getElementById("regno").value = student.regno;
  document.getElementById("name").value = student.name;
  document.getElementById("email").value = student.email;
  document.getElementById("dept").value = student.dept;
  document.getElementById("branch").value = student.branch;
  document.getElementById("college").value = student.college;
  editIndex = index;
}

// DELETE
function deleteStudent(index) {
  if (confirm("Are you sure you want to delete this student?")) {
    students.splice(index, 1);
    renderTable();
  }
}
