
function addStudent() {
    const name = document.getElementById("name").value.trim();
    const roll = document.getElementById("roll").value.trim();

    if (name === "" || roll === "") {
        alert("Please enter all details");
        return;
    }

    const li = document.createElement("li");
    li.textContent = name + " - Roll No: " + roll;

    const btn = document.createElement("button");
    btn.textContent = "Delete";

    btn.onclick = function() {
        li.remove();
    };

    li.appendChild(btn);
    document.getElementById("studentList").appendChild(li);

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
}
