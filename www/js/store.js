(function (App) {
    'use strict';

    // same shape as the backend model (todo.dart in the flutter version)
    function makeTodo(data) {
        var now = Date.now();
        return {
            id: App.utils.uuid(),
            text: data.text,
            importance: data.importance || 'basic',
            deadline: data.deadline || null,
            done: false,
            color: null,
            created_at: now,
            changed_at: now,
            last_updated_by: App.utils.deviceId()
        };
    }

    var todos = [];
    var listeners = [];

    function persist() {
        App.storage.saveTodos(todos);
        listeners.forEach(function (fn) { fn(todos); });
    }

    function indexOf(id) {
        for (var i = 0; i < todos.length; i++) {
            if (todos[i].id === id) return i;
        }
        return -1;
    }

    App.store = {
        init: function () {
            todos = App.storage.loadTodos();
        },

        subscribe: function (fn) {
            listeners.push(fn);
            return function () {
                listeners = listeners.filter(function (l) { return l !== fn; });
            };
        },

        all: function () {
            return todos.slice();
        },

        get: function (id) {
            var i = indexOf(id);
            return i === -1 ? null : todos[i];
        },

        countDone: function () {
            return todos.filter(function (t) { return t.done; }).length;
        },

        create: function (data) {
            var todo = makeTodo(data);
            todos.push(todo);
            persist();
            return todo;
        },

        update: function (id, patch) {
            var i = indexOf(id);
            if (i === -1) return null;
            todos[i] = Object.assign({}, todos[i], patch, {
                changed_at: Date.now(),
                last_updated_by: App.utils.deviceId()
            });
            persist();
            return todos[i];
        },

        toggleDone: function (id) {
            var todo = this.get(id);
            if (!todo) return null;
            return this.update(id, { done: !todo.done });
        },

        remove: function (id) {
            var i = indexOf(id);
            if (i === -1) return null;
            var removed = todos.splice(i, 1)[0];
            persist();
            return { todo: removed, index: i };
        },

        restore: function (todo, index) {
            todos.splice(Math.min(index, todos.length), 0, todo);
            persist();
        }
    };
})(window.App = window.App || {});
