const togglePassword = document.getElementById('togglePassword');
        const passwordInput = document.getElementById('password');

        togglePassword.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            this.textContent = type === 'password' ? '👁️' : '🙈';
        });

        // 2. Validasi Real-Time
        const passwordError = document.getElementById('passwordError');
        passwordInput.addEventListener('input', function() {
            if (this.value.length > 0 && this.value.length < 8) {
                passwordError.style.display = 'block';
                this.style.borderColor = '#ef4444'; // Merah
            } else {
                passwordError.style.display = 'none';
                this.style.borderColor = 'var(--border-color)';
            }
        });

        // 3. Animasi Loading & Fetch API
        document.getElementById('formLogin').addEventListener('submit', async function(e) {
            e.preventDefault();

            // Cegah submit jika password kurang dari 8
            if (passwordInput.value.length < 8) {
                passwordInput.focus();
                return;
            }

            const btnSubmit = document.getElementById('btnSubmit');
            const originalText = btnSubmit.innerHTML;

            // Ubah tombol ke mode loading
            btnSubmit.innerHTML = '⏳ Memproses...';
            btnSubmit.disabled = true;
            btnSubmit.style.opacity = '0.7';

            const username = document.getElementById('username').value;
            const password = passwordInput.value;

            try {
                // Pastikan server PHP Anda berjalan di localhost:8000
                const response = await fetch('http://localhost:8000/login.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });

                const result = await response.json();

                if (response.ok) {
                    // 4. SweetAlert2 Sukses
                    Swal.fire({
                        title: 'Berhasil Login!',
                        text: result.message,
                        icon: 'success',
                        confirmButtonColor: '#1e3a8a'
                    }).then(() => {
                        // Simpan token (jika ada) dan arahkan ke dashboard
                        console.log("Token:", result.token);
                        // window.location.href = 'dashboard.html'; 
                    });
                } else {
                    // SweetAlert2 Gagal
                    Swal.fire({
                        title: 'Gagal!',
                        text: result.message,
                        icon: 'error',
                        confirmButtonColor: '#1e3a8a'
                    });
                }
            } catch (error) {
                Swal.fire({
                    title: 'Error Koneksi!',
                    text: 'Pastikan server PHP (localhost:8000) sudah berjalan.',
                    icon: 'warning',
                    confirmButtonColor: '#1e3a8a'
                });
            } finally {
                // Kembalikan tombol ke semula
                btnSubmit.innerHTML = originalText;
                btnSubmit.disabled = false;
                btnSubmit.style.opacity = '1';
            }
        });