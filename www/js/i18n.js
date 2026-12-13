(function (App) {
    'use strict';

    var strings = {
        ru: {
            appName: 'Сделано',
            title: 'Мои дела',
            subtitle: 'Выполнено —',
            deletedTask: 'Удалено',
            undo: 'Отменить',
            save: 'СОХРАНИТЬ',
            hintMessage: 'Что нужно сделать...',
            priority: 'Важность',
            completeDate: 'Сделать до',
            delete: 'Удалить',
            todoView: 'Запись',
            task: 'Дело',
            createdAt: 'Создано',
            changedAt: 'Изменено',
            deadline: 'Срок',
            newShortTodo: 'Новое',
            withoutDeadline: 'Нет',
            low: 'Низкий',
            basic: 'Нет',
            important: 'Высокий',
            emptyInput: 'Ошибка: - пустой ввод',
            cancel: 'Отменить',
            deleteConfirm: 'Удалить?',
            notFound: 'Страница не найдена',
            toList: 'К списку'
        },
        en: {
            appName: 'Done',
            title: 'My tasks',
            subtitle: 'Completed —',
            deletedTask: 'Deleted',
            undo: 'Undo',
            save: 'SAVE',
            hintMessage: 'What need to do...',
            priority: 'Priority',
            completeDate: 'Complete by',
            delete: 'Delete',
            todoView: 'TASK',
            task: 'Task',
            createdAt: 'Created at',
            changedAt: 'Changed at',
            deadline: 'Deadline',
            newShortTodo: 'New',
            withoutDeadline: 'Without deadline',
            low: 'Low',
            basic: 'Basic',
            important: 'Important',
            emptyInput: 'Error: - message is empty',
            cancel: 'Cancel',
            deleteConfirm: 'Delete?',
            notFound: 'Page not found',
            toList: 'Back to list'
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
        },

        formatDateTime: function (ms) {
            return new Date(ms).toLocaleString(locale, {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }
    };

    App.t = App.i18n.t;
})(window.App = window.App || {});
