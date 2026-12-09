    // 2. Загрузка повторяющихся блоков (п.3-4)
    const catalogContainer = document.getElementById('catalog-container');
    
    // Массив, где мы будем хранить выбранные товары
    let cart = []; 

    if (catalogContainer) {
        fetch('data/blocks.json')
            .then(response => response.json())
            .then(data => {
                data.forEach(item => {
                    // Для каждого товара создаем карточку с полем ввода и кнопкой
                    catalogContainer.innerHTML += `
                        <div class="card">
                            <h3>${item.title}</h3>
                            <p>${item.desc}</p>
                            <span class="price">${item.price} ₽</span>
                            <div class="card-actions">
                                <input type="number" id="qty-${item.id}" value="1" min="1" max="10" class="qty-input">
                                <button class="add-to-cart-btn" data-id="${item.id}" data-title="${item.title}" data-price="${item.price}">
                                    В заказ
                                </button>
                            </div>
                        </div>
                    `;
                });

                // Добавляем обработчик клика на весь контейнер (делегирование событий)
                catalogContainer.addEventListener('click', (e) => {
                    // Если нажата кнопка "В заказ"
                    if (e.target.classList.contains('add-to-cart-btn')) {
                        const id = e.target.dataset.id;
                        const title = e.target.dataset.title;
                        const price = parseFloat(e.target.dataset.price);
                        
                        // Находим поле ввода количества именно для этого товара
                        const qtyInput = document.getElementById(`qty-${id}`);
                        const quantity = parseInt(qtyInput.value);

                        if (quantity > 0) {
                            // Проверяем, есть ли уже этот товар в корзине
                            const existingItem = cart.find(item => item.id === id);
                            
                            if (existingItem) {
                                existingItem.quantity += quantity; // Если есть, увеличиваем количество
                            } else {
                                cart.push({ id, title, price, quantity }); // Если нет, добавляем новый
                            }

                            updateCartUI(); // Обновляем цифры внизу страницы
                            
                            // Небольшое уведомление, что товар добавлен
                            alert(`"${title}" (${quantity} шт.) добавлен в заказ!`);
                        }
                    }
                });
            })
            .catch(err => {
                console.error(err);
                catalogContainer.innerHTML = `<p style="color:red;">Ошибка загрузки данных.</p>`;
            });
    }

    // Функция для пересчета итогов
    function updateCartUI() {
        let totalItems = 0;
        let totalPrice = 0;
        
        // Считаем общее количество и сумму
        cart.forEach(item => {
            totalItems += item.quantity;
            totalPrice += item.price * item.quantity;
        });

        // Выводим на страницу
        document.getElementById('cart-total-items').textContent = totalItems;
        document.getElementById('cart-total-price').textContent = totalPrice;
    }
