const form = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const tableBody = document.getElementById("tableBody");
const userTable = document.getElementById("userTable");

form.onsubmit = (e) => {
    e.preventDefault(); 

    let name = nameInput.value;
    let email = emailInput.value;
    let age = ageInput.value;
    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${name}</td>
        <td>${email}</td>
        <td>${age}</td>
        <td>
            <i class="fas fa-edit my-edit-icon" style="cursor:pointer; margin: 0 5px; color: #2ecc71;"></i>
            <i class="fas fa-trash-alt delete-icon" style="cursor:pointer; margin: 0 5px; color: #e74c3c;"></i>
            <i class="fas fa-sync refresh-icon" style="cursor:pointer; margin: 0 5px; color: #3498db;"></i>
        </td>
    `;
    const editIcon = row.querySelector(".my-edit-icon");
    editIcon.onclick = () => {
        nameInput.value = row.cells[0].innerText;
        emailInput.value = row.cells[1].innerText;
        ageInput.value = row.cells[2].innerText;
        row.remove();
        if (tableBody.children.length === 0) {
            userTable.style.display = "none";
        }
    };
    const deleteIcon = row.querySelector(".delete-icon");
    deleteIcon.onclick = () => {
        if (confirm("هل أنت متأكد من حذف هذا المستخدم؟")) {
            row.remove(); 
            if (tableBody.children.length === 0) {
                userTable.style.display = "none";
            }
        }
    };
    const refreshIcon = row.querySelector(".refresh-icon");
    refreshIcon.onclick = () => {
        form.reset();
    };
    tableBody.appendChild(row);
    userTable.style.display = "table";
    form.reset();
};