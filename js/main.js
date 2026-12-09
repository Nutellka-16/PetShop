document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. ПОДСВЕТКА АКТИВНОЙ СТРАНИЦЫ В МЕНЮ
    // ==========================================
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // ==========================================
    // 2. ЗАГРУЗКА СТРАНИЦЫ СТУДЕНТА (about.html)
    // ==========================================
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
            })
            .catch(err => console.error("Ошибка загрузки данных студента:", err));
    }

    // ==========================================
    // 3. КАТАЛОГ ТОВАРОВ И КОРЗИНА (catalog.html)
    // ==========================================
    const catalogContainer = document.getElementById('catalog-container');
    let cart = []; // Массив для хранения выбранных товаров

    if (catalogContainer) {
        fetch('data/blocks.json')
            .then(response => response.json())
            .then(data => {
                // Отрисовываем карточки
                data.forEach(item => {
                    catalogContainer.innerHTML += `
                        <div class="card">
                            <h3>${item.title}</h3>
                            <p>${item.desc}</p>
                            <span class="price">${item.price} ₽</span>
                            <div class="card-actions">
                                <input type="number" id="qty-${item.id}" value="1" min="1" max="99" class="qty-input">
                                <button class="add-to-cart-btn" data-id="${item.id}" data-title="${item.title}" data-price="${item.price}">
                                    В заказ
                                </button>
                            </div>
                        </div>
                    `;
                });

                // Обработчик кликов по кнопкам "В заказ"
                catalogContainer.addEventListener('click', (e) => {
                    if (e.target.classList.contains('add-to-cart-btn')) {
                        // Получаем данные из кнопки
                        const id = e.target.getAttribute('data-id');
                        const title = e.target.getAttribute('data-title');
                        const price = parseFloat(e.target.getAttribute('data-price'));
                        
                        // Получаем количество из поля ввода рядом с кнопкой
                        const qtyInput = document.getElementById(`qty-${id}`);
                        const quantity = parseInt(qtyInput.value);

                        if (quantity > 0) {
                            // Проверяем, есть ли товар уже в корзине
                            const existingItem = cart.find(item => item.id === id);
                            
                            if (existingItem) {
                                existingItem.quantity += quantity; // Увеличиваем количество
                            } else {
                                cart.push({ id, title, price, quantity }); // Добавляем новый
                            }

                            updateCartUI(); // Обновляем цифры внизу
                            
                            // Красивое уведомление
                            const originalText = e.target.textContent;
                            e.target.textContent = "Добавлено!";
                            e.target.style.backgroundColor = "#4caf50"; // Зеленый
                            setTimeout(() => {
                                e.target.textContent = originalText;
                                e.target.style.backgroundColor = ""; // Возвращаем как было
                            }, 1000);
                        }
                    }
                });
            })
            .catch(err => {
                console.error(err);
                catalogContainer.innerHTML = `<p style="color:red; text-align:center; width:100%;">Ошибка загрузки товаров. Убедитесь, что запущен локальный сервер.</p>`;
            });
    }

    // Функция для пересчета итоговой суммы
    function updateCartUI() {
        let totalItems = 0;
        let totalPrice = 0;
        
        cart.forEach(item => {
            totalItems += item.quantity;
            totalPrice += item.price * item.quantity;
        });

        const totalItemsEl = document.getElementById('cart-total-items');
        const totalPriceEl = document.getElementById('cart-total-price');

        if (totalItemsEl && totalPriceEl) {
            totalItemsEl.textContent = totalItems;
            totalPriceEl.textContent = totalPrice;
        }
    }

    // ==========================================
    // 4. ВАЛИДАЦИЯ ФОРМЫ (form.html)
    // ==========================================
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const status = document.getElementById('form-status');
            const formData = new FormData(feedbackForm);
            
            let isValid = true;
            for (let [key, value] of formData.entries()) {
                if (!value || value.trim() === "") {
                    isValid = false;
                }
            }

            if (!isValid) {
                status.textContent = "Пожалуйста, заполните все поля!";
                status.style.color = "red";
                return;
            }

            status.textContent = "Отправка...";
            status.style.color = "black";

            fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                body: formData
            })
            .then(response => {
                if (response.ok) {
                    status.textContent = "Заказ успешно оформлен!";
                    status.style.color = "green";
                    feedbackForm.reset();
                } else {
                    throw new Error('Ошибка сервера');
                }
            })
            .catch(error => {
                status.textContent = "Ошибка при отправке.";
                status.style.color = "red";
            });
        });
    }
});
