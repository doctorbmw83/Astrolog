const hamb = document.querySelector("#hamb");
const popup = document.querySelector("#popup");
const body = document.body;
const menuSource = document.querySelector("#menu");

// Защита от ошибок, если обязательные элементы отсутствуют в разметке
if (!hamb || !popup || !menuSource) {
    console.warn("Мобильное меню: не найдены элементы #hamb, #popup или #menu");
} else {
    initMenu();
}

function initMenu() {
    // Клонируем меню, чтобы задать свои стили для мобильной версии
    const menu = menuSource.cloneNode(1);

    // При клике на иконку hamb вызываем ф-ию hambHandler
    hamb.addEventListener("click", hambHandler);

    // Выполняем действия при клике ..
    function hambHandler(e) {
        e.preventDefault();
        // Переключаем стили элементов при клике
        popup.classList.toggle("open");
        hamb.classList.toggle("active");
        body.classList.toggle("noscroll");
        renderPopup(menu);
    }

    // Здесь мы рендерим элементы в наш попап
    function renderPopup(menu) {
        popup.appendChild(menu);
    }

    // Код для закрытия меню при нажатии на ссылку
    const links = Array.from(menu.children);

    // Для каждого элемента меню при клике вызываем ф-ию
    links.forEach((link) => {
        link.addEventListener("click", closeOnClick);
    });

    // Закрытие попапа при клике на меню
    function closeOnClick() {
        popup.classList.remove("open");
        hamb.classList.remove("active");
        body.classList.remove("noscroll");
    }
}









