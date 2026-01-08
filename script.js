// =====================================
// Inisialisasi elemen
// =====================================
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");
const filterTodo = document.getElementById("filterTodo");

// =====================================
// Event submit form
// =====================================
todoForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validasi input
    if (todoInput.value === "" || dateInput.value === "") {
        alert("To-do dan tanggal wajib diisi!");
        return;
    }

    // Tambah to-do ke list
    addTodo(todoInput.value, dateInput.value);

    // Reset form
    todoInput.value = "";
    dateInput.value = "";
});

// =====================================
// Fungsi menambahkan to-do
// =====================================
function addTodo(text, date) {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center bg-gray-100 p-2 rounded";

    li.innerHTML = `
        <div>
            <p class="font-semibold">${text}</p>
            <small class="text-gray-500">${date}</small>
        </div>
        <button class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">
            Hapus
        </button>
    `;

    // Event hapus to-do
    li.querySelector("button").addEventListener("click", function () {
        li.remove();
    });

    todoList.appendChild(li);
}

// =====================================
// Filter to-do berdasarkan tanggal
// =====================================
filterTodo.addEventListener("change", function () {
    const todos = todoList.querySelectorAll("li");
    const today = new Date().toISOString().split("T")[0];

    todos.forEach(todo => {
        const todoDate = todo.querySelector("small").innerText;

        if (filterTodo.value === "today") {
            todo.style.display = todoDate === today ? "flex" : "none";
        } else {
            todo.style.display = "flex";
        }
    });
});
