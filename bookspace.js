/**
 * BookSpace — клиентский скрипт.
 * Без внешних зависимостей: подтверждение действий и мелкие интерактивные детали.
 */
document.addEventListener('DOMContentLoaded', function () {
    // Подтверждение необратимых действий (удаление записи, отмена брони)
    document.querySelectorAll('form[data-confirm]').forEach(function (form) {
        form.addEventListener('submit', function (event) {
            if (!window.confirm(form.dataset.confirm)) {
                event.preventDefault();
            }
        });
    });

    // Автоотправка фильтров каталога при изменении полей выбора
    var filterForm = document.querySelector('.filters');
    if (filterForm) {
        filterForm.querySelectorAll('select').forEach(function (select) {
            select.addEventListener('change', function () {
                filterForm.submit();
            });
        });
    }
});
