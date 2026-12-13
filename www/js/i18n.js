(function (App) {
    'use strict';

    var strings = {
        ru: {
            appName: 'Сделано',
            title: 'Мои дела',
            subtitle: 'Выполнено —',
            save: 'СОХРАНИТЬ',
            hintMessage: 'Что нужно сделать...',
            priority: 'Важность',
            completeDate: 'Сделать до',
            delete: 'Удалить',
            low: 'Низкий',
            basic: 'Нет',
            important: 'Высокий',
            emptyInput: 'Ошибка: - пустой ввод',
            deleteConfirm: 'Удалить?'
        },
        en: {
            appName: 'Done',
            title: 'My tasks',
            subtitle: 'Completed —',
            save: 'SAVE',
            hintMessage: 'What need to do...',
            priority: 'Priority',
            completeDate: 'Complete by',
            delete: 'Delete',
            low: 'Low',
            basic: 'Basic',
            important: 'Important',
            emptyInput: 'Error: - message is empty',
            deleteConfirm: 'Delete?'
        }
    };

    var browserLang = (navigator.language || 'en').toLowerCase();
    var lang = browserLang.indexOf('ru') === 0 ? 'ru' : 'en';
    var locale = lang === 'ru' ? 'ru-RU' : 'en-US';

    document.documentElement.lang = lang;

    App.i18n = {
        lang: lang,

        t: function (key) {
            return strings[lang][key] || strings.en[key] || key;
        },

        // "13 декабря 2026 г." / "December 13, 2026"
        formatDate: function (ms) {
            return new Date(ms).toLocaleDateString(locale, {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            });
        }
    };

    App.t = App.i18n.t;
})(window.App = window.App || {});
