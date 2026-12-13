(function (App) {
    'use strict';

    function start() {
        App.store.init();

        App.router
            .on('', App.views.list)
            .on('new', App.views.form)
            .on('edit/:id', App.views.form)
            .otherwise(function () {
                App.router.replace('');
            })
            .start(document.getElementById('app'));

        // android hardware back: close form, on the list - exit
        document.addEventListener('backbutton', function () {
            if (App.router.path()) {
                history.back();
            } else if (navigator.app) {
                navigator.app.exitApp();
            }
        }, false);
    }

    // cordova.js is missing when www/ is opened as a plain page
    if (window.cordova) {
        document.addEventListener('deviceready', start, false);
    } else {
        document.addEventListener('DOMContentLoaded', start);
    }
})(window.App = window.App || {});
