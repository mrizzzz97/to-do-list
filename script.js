// Ambil elemen dari HTML
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// siapkan variabel untuk menyimpan data tugas ke dalam array
let tasks = [];

// Fungsi untuk render tugas ke dalam list
function renderTasks() {
  taskList.innerHTML = ""; // kosongkan dulu isi daftar

  // Loop setiap item di array tasks
  tasks.forEach((task, index) => {
    const li = document.createElement("li"); // buat elemen <li>
    li.textContent = task; // isi teks dengan nama tugas

    // Buat tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Hapus";
    deleteBtn.classList.add("delete-button");

    // Event listener tombol hapus
    deleteBtn.addEventListener("click", () => {
      li.classList.add("removing"); // tambahkan animasi keluar
      setTimeout(() => {
        deleteTask(index);
      }, 400); // sesuai durasi animasi fadeOut
    });

    // Masukkan tombol hapus ke dalam <li>
    li.appendChild(deleteBtn);

    // Masukkan <li> ke dalam <ul>
    taskList.appendChild(li);
  });
}

// Fungsi untuk menambah tugas baru
function addTask() {
  const task = taskInput.value.trim(); // ambil teks input, hapus spasi depan/belakang

  // Validasi: kalau kosong, tampilkan alert
  if (task === "") {
    alert("Tugas tidak boleh kosong!");
  } else {
    // Masukkan ke array
    tasks.push(task);

    // Tampilkan ulang daftar
    renderTasks();

    // Kosongkan input setelah ditambah
    taskInput.value = "";
  }
}

// Fungsi untuk menghapus tugas berdasarkan index
function deleteTask(index) {
  tasks.splice(index, 1); // hapus 1 item dari array
  renderTasks(); // tampilkan ulang
}

// Event listener saat tombol "Tambah" diklik
addBtn.addEventListener("click", addTask);

// Event listener untuk menambahkan dengan menekan tombol "Enter"
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Render awal (saat halaman pertama kali dibuka)
renderTasks();
