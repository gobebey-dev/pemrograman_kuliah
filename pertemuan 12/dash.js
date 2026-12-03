
        const temaTersimpan = localStorage.getItem("tema");
        const htmlElement = document.documentElement;
        const btnTheme = document.getElementById("btnTheme");
        const themeIcon = document.getElementById("themeicon");

        if (temaTersimpan === "dark") {
            htmlElement.setAttribute("data-bs-theme", "dark");
            themeIcon.classList.remove("fa-moon");
            themeIcon.classList.add("fa-sun");
        } else {
            htmlElement.setAttribute("data-bs-theme", "light");
            themeIcon.classList.remove("fa-sun");
            themeIcon.classList.add("fa-moon");
            localStorage.setItem("tema", "light");
        }


        btnTheme.addEventListener("click", klikTema);

        function klikTema() {
            const temaAKtif = htmlElement.getAttribute("data-bs-theme");
            if (temaAKtif == "dark") {
                htmlElement.setAttribute("data-bs-theme", "light");
                themeIcon.classList.remove("fa-sun");
                themeIcon.classList.add("fa-moon");
                localStorage.setItem("tema", "light");
            } else {
                htmlElement.setAttribute("data-bs-theme", "dark");
                themeIcon.classList.remove("fa-moon");
                themeIcon.classList.add("fa-sun");
                localStorage.setItem("tema", "dark");
            }
        }
        const btnAside = document.getElementById("btnAside");
        const sidebar = document.getElementById("sidebar");
        btnAside.addEventListener("click", klikAside);
        function klikAside() {
            sidebar.classList.toggle("collapsed");
        }