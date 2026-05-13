document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // --- 2. Smooth Scrolling ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            navLinks.classList.remove('active'); // Close mobile menu on click
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                // Offset for fixed navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- 3. Scroll Fade-In Animation ---
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // Trigger visible for elements already in viewport on load
    setTimeout(() => {
        faders.forEach(fader => {
            const rect = fader.getBoundingClientRect();
            if(rect.top < window.innerHeight) {
                fader.classList.add('visible');
            }
        });
    }, 100);

    // --- 4. Load Data Siswa (Mock Data / API) ---
    const siswaContainer = document.getElementById('siswa-container');
    
    // TODO: Ganti dengan URL Google Apps Script Anda jika sudah ada
    const API_URL = null; // Contoh: "https://script.google.com/macros/s/AKfyc.../exec"

    // Mock Data sementara untuk mendemonstrasikan UI
    const mockDataSiswa = [
        {
            "No": 1,
            "Nama Siswa": "Ahmad Fauzi",
            "Jabatan": "Ketua Kelas",
            "Keahlian Khusus": "Networking",
            "Foto": "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop"
        },
        {
            "No": 2,
            "Nama Siswa": "Siti Aminah",
            "Jabatan": "Sekretaris",
            "Keahlian Khusus": "Web Design",
            "Foto": "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
        },
        {
            "No": 3,
            "Nama Siswa": "Rizky Pratama",
            "Jabatan": "Bendahara",
            "Keahlian Khusus": "Hardware & PC Assembly",
            "Foto": "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop"
        },
        {
            "No": 4,
            "Nama Siswa": "Dina Lestari",
            "Jabatan": "Anggota",
            "Keahlian Khusus": "Linux Admin",
            "Foto": "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop"
        },
        {
            "No": 5,
            "Nama Siswa": "Budi Setiawan",
            "Jabatan": "Anggota",
            "Keahlian Khusus": "Troubleshooting",
            "Foto": "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=200&auto=format&fit=crop"
        }
    ];

    function renderSiswa(data) {
        siswaContainer.innerHTML = ''; // Kosongkan container
        
        if (data.length === 0) {
            siswaContainer.innerHTML = '<p class="loading">Belum ada data siswa.</p>';
            return;
        }

        data.forEach((siswa, index) => {
            // Jika tidak ada foto, gunakan foto placeholder
            const fotoUrl = siswa["Foto"] || `https://ui-avatars.com/api/?name=${encodeURIComponent(siswa["Nama Siswa"])}&background=800000&color=fff`;
            
            const delay = index * 0.1; // Efek stagger animation
            
            const cardHTML = `
                <div class="siswa-card" style="animation: fadeUp 0.5s ease forwards ${delay}s; opacity: 0; transform: translateY(20px);">
                    <img src="${fotoUrl}" alt="Foto ${siswa["Nama Siswa"]}" class="siswa-foto" onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(siswa["Nama Siswa"])}&background=800000&color=fff'">
                    <h3 class="siswa-nama">${siswa["Nama Siswa"]}</h3>
                    <p class="siswa-jabatan">${siswa["Jabatan"] || 'Anggota'}</p>
                    <span class="siswa-keahlian">${siswa["Keahlian Khusus"] || 'TKJ'}</span>
                </div>
            `;
            siswaContainer.insertAdjacentHTML('beforeend', cardHTML);
        });
    }

    // Animasi custom untuk render kartu secara berurutan
    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fadeUp {
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);

    async function loadData() {
        if (API_URL) {
            try {
                const response = await fetch(API_URL);
                if (!response.ok) throw new Error('Gagal mengambil data dari API');
                const result = await response.json();
                // Asumsi data array ada di property 'data' atau langsung array
                const dataSiswa = result.data ? result.data : result;
                renderSiswa(dataSiswa);
            } catch (error) {
                console.error('Error fetching data:', error);
                siswaContainer.innerHTML = '<p class="loading" style="color: red;">Gagal memuat data. Menggunakan data simulasi.</p>';
                setTimeout(() => renderSiswa(mockDataSiswa), 2000); // Fallback ke mock data
            }
        } else {
            // Gunakan mock data jika API_URL kosong
            renderSiswa(mockDataSiswa);
        }
    }

    // Mulai memuat data
    loadData();
});
