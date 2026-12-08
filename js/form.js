document.getElementById('feedback-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Предотвращаем стандартную отправку
    
    const form = e.target;
    const status = document.getElementById('form-status');
    const formData = new FormData(form);
    
    // Проверка, чтобы не отправлялись пустые значения по умолчанию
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

    // Отправка на удаленный сервер (используем тестовый API jsonplaceholder)
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        if (response.ok) {
            status.textContent = "Успешно отправлено!";
            status.style.color = "green";
            form.reset();
        } else {
            throw new Error('Ошибка сервера');
        }
    })
    .catch(error => {
        status.textContent = "Ошибка при отправке.";
        status.style.color = "red";
    });
});