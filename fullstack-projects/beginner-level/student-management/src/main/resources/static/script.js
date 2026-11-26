console.log("JavaScript file loaded successfully!");

const API_URL = "/api/students";

let editingStudentId = null;

// Load all students
async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load students");
        }

        const students = await response.json();

        displayStudents(students);

    } catch (error) {
        console.error("Error:", error);
        alert("Unable to load student records. Please try again.");
    }
}

// Display students in the table
function displayStudents(students) {
    const tableBody = document.getElementById("studentTableBody");

    tableBody.innerHTML = "";

    if (students.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 7;
        cell.textContent = "No student records found.";
        cell.style.textAlign = "center";

        row.appendChild(cell);
        tableBody.appendChild(row);

        return;
    }

    students.forEach(student => {
        const row = document.createElement("tr");

        const values = [
            student.id,
            student.fullName,
            student.studentId,
            student.email,
            student.department,
            student.semester
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        actionCell.classList.add("action-buttons");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.classList.add("edit-btn");

        editButton.addEventListener("click", function () {

            editingStudentId = student.id;

            document.getElementById("formTitle").textContent = "Update Student";
            document.getElementById("submitButton").textContent = "Update Student";
            document.getElementById("cancelButton").style.display = "inline-block";

            document.getElementById("fullName").value = student.fullName;
            document.getElementById("studentId").value = student.studentId;
            document.getElementById("email").value = student.email;
            document.getElementById("department").value = student.department;
            document.getElementById("semester").value = student.semester;

        });

        actionCell.appendChild(editButton);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        actionCell.appendChild(deleteButton);

        deleteButton.addEventListener("click", async function () {

            const confirmDelete = confirm("Are you sure you want to delete this student?");

            if (!confirmDelete) {
                return;
            }

            try {
                const response = await fetch(`${API_URL}/${student.id}`, {
                    method: "DELETE"
                });

                if (!response.ok) {
                    throw new Error("Failed to delete student");
                }

                alert("Student deleted successfully!");

                loadStudents();

            } catch (error) {
                console.error("Delete Error:", error);
                alert("Failed to delete student!");
            }

        });

        row.appendChild(actionCell);
        tableBody.appendChild(row);
    });
}

// Add New Student
const studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const student = {
        fullName: document.getElementById("fullName").value,
        studentId: document.getElementById("studentId").value,
        email: document.getElementById("email").value,
        department: document.getElementById("department").value,
        semester: document.getElementById("semester").value
    };

    try {
        const response = await fetch(
            editingStudentId ? `${API_URL}/${editingStudentId}` : API_URL,
            {
                method: editingStudentId ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(student)
            }
        );

        if (!response.ok) {
            throw new Error("Failed to add student");
        }

        studentForm.reset();

        loadStudents();

        alert(editingStudentId ? "Student updated successfully!" : "Student added successfully!");

        editingStudentId = null;

        document.getElementById("formTitle").textContent = "Add New Student";
        document.getElementById("submitButton").textContent = "Add Student";
        document.getElementById("cancelButton").style.display = "none";

    } catch (error) {
        console.error("Error:", error);
        alert(editingStudentId ? "Failed to update student!" : "Failed to add student!");
    }
});

// Search Students
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", async function () {

    const keyword = searchInput.value.trim();

    if (keyword === "") {
        loadStudents();
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/search?keyword=${encodeURIComponent(keyword)}`
        );

        if (!response.ok) {
            throw new Error("Search failed");
        }

        const students = await response.json();

        displayStudents(students);

    } catch (error) {
        console.error("Search Error:", error);
        alert("Unable to search students. Please try again.");
    }
});

// Cancel Edit
document.getElementById("cancelButton").addEventListener("click", function () {

    studentForm.reset();

    editingStudentId = null;

    document.getElementById("formTitle").textContent = "Add New Student";
    document.getElementById("submitButton").textContent = "Add Student";
    document.getElementById("cancelButton").style.display = "none";

});

// Load students when page opens
loadStudents();