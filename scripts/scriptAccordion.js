document.querySelectorAll(".accordion-button").forEach((button) => {
    // Инициализация ARIA-состояния кнопок (type="button" задан в разметке)
    button.setAttribute("aria-expanded", "false");

    button.addEventListener("click", () => {
        // Закрыть все остальные секции
        const allContents = document.querySelectorAll(".accordion-content");
        allContents.forEach((content) => {
            if (content !== button.nextElementSibling) {
                content.style.display = "none";
            }
        });

        // Закрыть остальные кнопки
        document.querySelectorAll(".accordion-button").forEach((otherButton) => {
            if (otherButton !== button) {
                otherButton.setAttribute("aria-expanded", "false");
            }
        });

        // Переключить текущее содержимое
        const content = button.nextElementSibling;
        const isOpen = button.getAttribute("aria-expanded") === "true";
        if (isOpen) {
            content.style.display = "none";
            button.setAttribute("aria-expanded", "false");
        } else {
            content.style.display = "block";
            button.setAttribute("aria-expanded", "true");
        }
    });
});
