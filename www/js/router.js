(function (App) {
    'use strict';

    // tiny hash router: #/  #/new  #/edit/<id>  #/todo/<id>
    var routes = [];
    var fallback = null;
    var root = null;
    var cleanup = null;

    function compile(pattern) {
        var keys = [];
        var source = pattern
            .replace(/\//g, '\\/')
            .replace(/:(\w+)/g, function (_, key) {
                keys.push(key);
                return '([^/]+)';
            });
        return { re: new RegExp('^' + source + '$'), keys: keys };
    }

    function currentPath() {
        return decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    }

    function resolve() {
        var path = currentPath();

        if (typeof cleanup === 'function') {
            cleanup();
        }
        cleanup = null;

        for (var i = 0; i < routes.length; i++) {
            var m = routes[i].re.exec(path);
            if (m) {
                var params = {};
                routes[i].keys.forEach(function (key, idx) {
                    params[key] = m[idx + 1];
                });
                window.scrollTo(0, 0);
                cleanup = routes[i].view(root, params);
                return;
            }
        }
        if (fallback) {
            cleanup = fallback(root, { path: path });
        }
    }

    App.router = {
        on: function (pattern, view) {
            var r = compile(pattern);
            r.view = view;
            routes.push(r);
            return this;
        },

        otherwise: function (view) {
            fallback = view;
            return this;
        },

        start: function (el) {
            root = el;
            window.addEventListener('hashchange', resolve);
            resolve();
        },

        go: function (path) {
            location.hash = '#/' + path;
        },

        // replace current entry so "back" doesn't return to a closed form
        replace: function (path) {
            history.replaceState(null, '', '#/' + path);
            resolve();
        },

        path: currentPath
    };
})(window.App = window.App || {});
