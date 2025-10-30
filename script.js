document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formTambah");
  const table = document.getElementById("tabelBuku");

  // Cek apakah halaman ini punya form tambah buku
  if (form && table) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const judul = document.getElementById("judul").value.trim();
      const penulis = document.getElementById("penulis").value.trim();

      if (judul && penulis) {
        const row = table.insertRow();
        const no = row.insertCell(0);
        const judulCell = row.insertCell(1);
        const penulisCell = row.insertCell(2);

        no.textContent = table.rows.length - 1;
        judulCell.textContent = judul;
        penulisCell.textContent = penulis;

        // Hapus isi input setelah ditambah
        form.reset();
      } else {
        alert("Harap isi Judul dan Penulis terlebih dahulu!");
      }
    });
  }
});
