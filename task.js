// --- 1. COOKIE LOGIC ---
        function setCookie(name, value, days) {
            const d = new Date();
            d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
            document.cookie = `${name}=${value};expires=${d.toUTCString()};path=/`;
        }

        function getCookie(name) {
            const cookies = document.cookie.split(';');
            for(let i = 0; i < cookies.length; i++) {
                let c = cookies[i].trim();
                if (c.indexOf(name + "=") == 0) return c.substring(name.length + 1);
            }
            return "";
        }

        function login() {
            const name = document.getElementById('nameInput').value;
            if(name) {
                setCookie("username", name, 7);
                displayWelcome(name);
            }
        }

        function logout() {
            document.cookie = "username=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
            document.getElementById('welcome-msg').style.display = 'none';
            document.getElementById('nameInput').value = '';
        }

        function displayWelcome(name) {
            const msg = document.getElementById('welcome-msg');
            msg.innerText = `Welcome ${name}!`;
            msg.style.display = 'block';
        }

        // --- 2. LOCALSTORAGE LOGIC (Dark Mode) ---
        function toggleDarkMode() {
            const isDark = document.body.classList.toggle('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        }

        // --- 3. SESSIONSTORAGE LOGIC (Counter) ---
        function updateCounter() {
            let count = sessionStorage.getItem('page_view_count');
            count = count ? parseInt(count) + 1 : 1;
            sessionStorage.setItem('page_view_count', count);
            document.getElementById('counter-text').innerText = `You visited this page ${count} times`;
        }

        // RUN ON LOAD
        window.onload = () => {
            // Check Cookie
            const user = getCookie("username");
            if (user) displayWelcome(user);

            // Check Dark Mode
            if (localStorage.getItem('theme') === 'dark') {
                document.body.classList.add('dark-mode');
            }

            // Update Session Counter
            updateCounter();
        };