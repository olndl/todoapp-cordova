(function (App) {
    'use strict';

    App.views = App.views || {};

    var t = App.t;
    var esc = App.utils.escapeHtml;

    function checkboxClass(todo) {
        if (todo.done) return 'checkbox checked';
        if (todo.importance === 'important') return 'checkbox high';
        return 'checkbox';
    }

    function priorityIcon(todo) {
        if (todo.done) return '';
        if (todo.importance === 'important') return '<i class="prio prio-high"></i>';
        if (todo.importance === 'low') return '<i class="prio prio-low"></i>';
        return '';
    }

    function itemHtml(todo) {
        var deadline = todo.deadline
            ? '<div class="todo-deadline">' + App.i18n.formatDate(todo.deadline) + '</div>'
            : '';

        return '' +
            '<li class="todo' + (todo.done ? ' done' : '') + '" data-id="' + esc(todo.id) + '">' +
                '<div class="todo-row">' +
                    '<button class="' + checkboxClass(todo) + '" data-action="toggle"></button>' +
                    '<div class="todo-body" data-action="edit">' +
                        '<div class="todo-text">' + priorityIcon(todo) + esc(todo.text) + '</div>' +
                        deadline +
                    '</div>' +
                    '<button class="icon-btn" data-action="info"><i class="ic ic-info"></i></button>' +
                '</div>' +
            '</li>';
    }

    App.views.list = function (root) {
        root.innerHTML = '' +
            '<div class="screen list-screen">' +
                '<header class="list-header">' +
                    '<h1 class="list-title">' + t('title') + '</h1>' +
                    '<div class="list-subtitle">' +
                        '<span class="done-count"></span>' +
                    '</div>' +
                '</header>' +
                '<section class="card">' +
                    '<ul class="todo-list"></ul>' +
                '</section>' +
                '<button class="fab" data-action="add"><i class="ic ic-add"></i></button>' +
            '</div>';

        var screen = root.firstElementChild;
        var listEl = screen.querySelector('.todo-list');
        var countEl = screen.querySelector('.done-count');

        function render() {
            listEl.innerHTML = App.store.all().map(itemHtml).join('');
            countEl.textContent = t('subtitle') + ' ' + App.store.countDone();
        }

        screen.addEventListener('click', function (e) {
            var target = e.target.closest('[data-action]');
            if (!target) return;

            var li = target.closest('.todo');
            var id = li && li.getAttribute('data-id');

            switch (target.getAttribute('data-action')) {
                case 'toggle':
                    App.store.toggleDone(id);
                    break;
                case 'edit':
                    App.router.go('edit/' + id);
                    break;
                case 'info':
                    App.router.go('todo/' + id);
                    break;
                case 'add':
                    App.router.go('new');
                    break;
            }
        });

        render();
        return App.store.subscribe(render);
    };
})(window.App = window.App || {});
