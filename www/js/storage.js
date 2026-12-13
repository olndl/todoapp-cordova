(function (App) {
    'use strict';

    var TODOS_KEY = 'todos';

    function read(key, fallback) {
        try {
            var raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            console.warn('storage: cannot read ' + key, e);
            return fallback;
        }
    }

    function write(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.warn('storage: cannot write ' + key, e);
        }
    }

    App.storage = {
        loadTodos: function () {
            return read(TODOS_KEY, []);
        },
        saveTodos: function (todos) {
            write(TODOS_KEY, todos);
        },
        get: read,
        set: write
    };
})(window.App = window.App || {});
