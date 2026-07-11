// Efek buka/tutup menu navigasi di HP
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Tutup menu setelah klik tautan
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Efek animasi batang keahlian saat halaman terlihat
const skillSection = document.getElementById('skills');
const skillBars = document.querySelectorAll('.skill-percent');

window.addEventListener('scroll', () => {
    const posisi = skillSection.getBoundingClientRect().top;
    const tinggiLayar = window.innerHeight;

    if (posisi < tinggiLayar - 100) {
        skillBars.forEach(bar => {
            bar.style.width = bar.classList.contains('html') ? '90%' :
                              bar.classList.contains('css') ? '85%' :
                              bar.classList.contains('js') ? '75%' : '80%';
        });
    }
});

// Efek perubahan warna navigasi saat gulir halaman
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 3px 15px rgba(184, 91, 120, 0.2)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.85)';
        navbar.style.boxShadow = '0 2px 12px rgba(184, 91, 120, 0.15)';
    }
});

// Pesan konfirmasi saat mengirim formulir
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('✅ Pesan berhasil dikirim! Terima kasih telah menghubungi saya 😊');
    this.reset();
});