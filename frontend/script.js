const API = "http://localhost:5000";

async function addStudent() {
    const name = document.getElementById("name").value;
    const studentClass = document.getElementById("class").value;
    const roll = document.getElementById("roll").value;

    await fetch(`${API}/students`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, class: studentClass, rollNo: roll })
    });

    loadStudents();
}

async function loadStudents() {
    const res = await fetch(`${API}/students`);
    const data = await res.json();

    const list = document.getElementById("studentList");
    list.innerHTML = "";

    data.forEach(s => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${s.name} 
            <button onclick="mark('${s._id}','Present')">P</button>
            <button onclick="mark('${s._id}','Absent')">A</button>
        `;
        list.appendChild(li);
    });
}

async function mark(id, status) {
    const date = new Date().toISOString().split("T")[0];

    await fetch(`${API}/attendance`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId: id, date, status })
    });

    alert("Attendance Marked");
}

loadStudents();
