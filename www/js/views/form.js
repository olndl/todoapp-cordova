(function (App) {
    'use strict';

    App.views = App.views || {};

    var t = App.t;
    var esc = App.utils.escapeHtml;

    function toInputDate(ms) {
        var d = new Date(ms);
        var mm = String(d.getMonth() + 1).padStart(2, '0');
        var dd = String(d.getDate()).padStart(2, '0');
        return d.getFullYear() + '-' + mm + '-' + dd;
    }

    function fromInputDate(value) {
        var p = value.split('-');
        return new Date(+p[0], +p[1] - 1, +p[2]).getTime();
    }

    function tomorrow() {
        var d = new Date();
        d.setHours(0, 0, 0, 0);
        d.setDate(d.getDate() + 1);
        return d.getTime();
    }

    function close() {
        if (history.length > 1) {
            history.back();
        } else {
            App.router.replace('');
        }
    }

    App.views.form = function (root, params) {
        var todo = params.id ? App.store.get(params.id) : null;
        if (params.id && !todo) {
            App.router.replace('');
            return;
        }

        var deadline = todo ? todo.deadline : null;
        var importance = todo ? todo.importance : 'basic';

        function option(value, label) {
            return '<option value="' + value + '"' + (value === importance ? ' selected' : '') + '>' + label + '</option>';
        }

        root.innerHTML = '' +
            '<div class="screen form-screen">' +
                '<header class="form-header">' +
                    '<button class="icon-btn" data-action="close"><i class="ic ic-close"></i></button>' +
                    '<button class="text-btn" data-action="save">' + t('save') + '</button>' +
                '</header>' +

                '<div class="card textarea-card">' +
                    '<textarea rows="4" placeholder="' + t('hintMessage') + '">' + (todo ? esc(todo.text) : '') + '</textarea>' +
                '</div>' +
                '<div class="form-error" hidden>' + t('emptyInput') + '</div>' +

                '<label class="field">' +
                    '<span class="field-label">' + t('priority') + '</span>' +
                    '<select class="importance">' +
                        option('basic', t('basic')) +
                        option('low', t('low')) +
                        option('important', '!! ' + t('important')) +
                    '</select>' +
                '</label>' +

                '<div class="field field-row">' +
                    '<div>' +
                        '<div class="field-label">' + t('completeDate') + '</div>' +
                        '<label class="deadline-value">' +
                            '<span></span>' +
                            '<input type="date" class="deadline-input">' +
                        '</label>' +
                    '</div>' +
                    '<label class="switch">' +
                        '<input type="checkbox" class="deadline-switch">' +
                        '<span class="slider"></span>' +
                    '</label>' +
                '</div>' +

                '<button class="delete-btn" data-action="delete"' + (todo ? '' : ' disabled') + '>' +
                    '<i class="ic ic-delete"></i>' + t('delete') +
                '</button>' +
            '</div>';

        var screen = root.firstElementChild;
        var textarea = screen.querySelector('textarea');
        var errorEl = screen.querySelector('.form-error');
        var select = screen.querySelector('.importance');
        var dateWrap = screen.querySelector('.deadline-value');
        var dateLabel = dateWrap.querySelector('span');
        var dateInput = screen.querySelector('.deadline-input');
        var switchInput = screen.querySelector('.deadline-switch');

        function renderDeadline() {
            switchInput.checked = !!deadline;
            dateWrap.hidden = !deadline;
            if (deadline) {
                dateLabel.textContent = App.i18n.formatDate(deadline);
                dateInput.value = toInputDate(deadline);
            }
        }

        function autosize() {
            textarea.style.height = 'auto';
            textarea.style.height = textarea.scrollHeight + 'px';
        }

        function save() {
            var text = textarea.value.trim();
            if (!text) {
                errorEl.hidden = false;
                textarea.focus();
                return;
            }

            var data = {
                text: text,
                importance: select.value,
                deadline: deadline
            };

            if (todo) {
                App.store.update(todo.id, data);
            } else {
                App.store.create(data);
            }
            close();
        }

        textarea.addEventListener('input', function () {
            errorEl.hidden = true;
            autosize();
        });

        switchInput.addEventListener('change', function () {
            if (switchInput.checked) {
                deadline = tomorrow();
                renderDeadline();
                if (dateInput.showPicker) {
                    try { dateInput.showPicker(); } catch (e) { /* not allowed here, user can tap the date */ }
                }
            } else {
                deadline = null;
                renderDeadline();
            }
        });

        dateInput.addEventListener('change', function () {
            if (dateInput.value) {
                deadline = fromInputDate(dateInput.value);
                renderDeadline();
            }
        });

        screen.addEventListener('click', function (e) {
            var target = e.target.closest('[data-action]');
            if (!target) return;

            switch (target.getAttribute('data-action')) {
                case 'close':
                    close();
                    break;
                case 'save':
                    save();
                    break;
                case 'delete':
                    if (todo && confirm(t('deleteConfirm'))) {
                        App.store.remove(todo.id);
                        close();
                    }
                    break;
            }
        });

        renderDeadline();
        autosize();
    };
})(window.App = window.App || {});
