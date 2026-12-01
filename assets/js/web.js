
// Mengambil elemen tombol menu
const menuToggle = document.getElementById('menuToggle');

// Mengambil elemen navigasi
const navMenu = document.getElementById('navMenu');

// Menambahkan event click pada tombol menu
menuToggle.addEventListener('click', () => {

    // Mengubah status menu aktif atau tidak aktif
    navMenu.classList.toggle('active');

    // Mengambil icon di dalam tombol
    const icon = menuToggle.querySelector('i');

    // Jika menu aktif, ubah icon menjadi X
    if (navMenu.classList.contains('active')) {

        icon.classList.replace('fa-bars', 'fa-xmark');

    } else {

        // Jika menu tidak aktif, ubah kembali menjadi hamburger
        icon.classList.replace('fa-xmark', 'fa-bars');

    }

});


// Menutup menu ketika salah satu navigasi diklik
document.querySelectorAll('#navMenu a').forEach(link => {

    link.addEventListener('click', () => {

        // Menghilangkan class active
        navMenu.classList.remove('active');

        // Mengembalikan icon menjadi hamburger
        const icon = menuToggle.querySelector('i');

        icon.classList.replace('fa-xmark', 'fa-bars');

    });

});
