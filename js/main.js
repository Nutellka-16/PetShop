document.addEventListener("DOMContentLoaded", () => {
    // 1. Подсветка текущей страницы в меню (п.1)
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // 2. Загрузка повторяющихся блоков (п.3-4)
    const catalogContainer = document.getElementById('catalog-container');
    if (catalogContainer) {
        fetch('data/blocks.json')
            .then(response => response.json())
            .then(data => {
                data.forEach(item => {
                    catalogContainer.innerHTML += `
                        <div class="card">
                            <h3>${item.title}</h3>
                            <p>${item.desc}</p>
                            <span class="price">${item.price} ₽</span>
                        </div>
                    `;
                });
            })
            .catch(err => console.error("Ошибка загрузки JSON (нужен локальный сервер):", err));
    }

    // 3. Загрузка данных студента (п.5-8)
    const studentInfo = document.getElementById('student-info');
    if (studentInfo) {
        fetch('data/student.json')
            .then(response => response.json())
            .then(data => {
                studentInfo.innerHTML = `
                    <div class="program-block">
                        <h2>${data.program.name}</h2>
                        <p>${data.program.description}</p>
                        <a href="${data.program.link}" target="_blank">Сайт программы</a>
                    </div>
                    <div class="person-block">
                        <img src="${data.student.photo}" alt="Студент">
                        <h3>Студент: ${data.student.name}</h3>
                        <p>Email: <a href="mailto:${data.student.email}">${data.student.email}</a></p>
                        <p>Ссылки: <a href="${data.student.test1}">Контрольная 1</a> | <a href="${data.student.test2}">Контрольная 2</a></p>
                    </div>
                    <div class="person-block">
                        <img src="${data.manager.photo}" alt="Руководитель">
                        <h3>Руководитель: ${data.manager.name}</h3>
                        <p>Email: <a href="mailto:${data.manager.email}">${data.manager.email}</a></p>
                        <a href="${data.manager.link}">Страница руководителя</a>
                    </div>
                    <div class="person-block">
                        <img src="${data.program_manager.photo}" alt="Менеджер">
                        <h3>Менеджер: ${data.program_manager.name}</h3>
                        <p>Email: <a href="mailto:${data.program_manager.email}">${data.program_manager.email}</a></p>
                        <a href="${data.program_manager.link}">Страница менеджера</a>
                    </div>
                `;
            });
    }
});