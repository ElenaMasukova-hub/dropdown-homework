document.addEventListener('DOMContentLoaded', function () {
    // Находим все дропдауны на странице
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(function (dropdown) {
        const valueElement = dropdown.querySelector('.dropdown__value');
        const listElement = dropdown.querySelector('.dropdown__list');
        const items = dropdown.querySelectorAll('.dropdown__item');

        // Клик по кнопке — открыть/закрыть список
        valueElement.addEventListener('click', function (event) {
            event.stopPropagation(); // чтобы не закрывалось сразу
            listElement.classList.toggle('dropdown__list_active');
        });

        // Клик по пункту списка
        items.forEach(function (item) {
            const link = item.querySelector('.dropdown__link');

            link.addEventListener('click', function (e) {
                e.preventDefault(); // запрещаем переход по ссылке

                // Меняем текст на кнопке
                valueElement.textContent = link.textContent.trim();

                // Закрываем список
                listElement.classList.remove('dropdown__list_active');
            });
        });
    });

    // Закрываем все списки при клике вне дропдауна
    document.addEventListener('click', function () {
        document.querySelectorAll('.dropdown__list_active').forEach(function (list) {
            list.classList.remove('dropdown__list_active');
        });
    });
});