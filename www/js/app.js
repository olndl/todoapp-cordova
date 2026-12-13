(function (App) {
    'use strict';

    function start() {
        document.getElementById('app').textContent = 'Done';
    }

    // cordova.js is missing when www/ is opened as a plain page
    if (window.cordova) {
        document.addEventListener('deviceready', start, false);
    } else {
        document.addEventListener('DOMContentLoaded', start);
    }
})(window.App = window.App || {});
