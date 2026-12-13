(function (App) {
    'use strict';

    function uuid() {
        if (window.crypto && crypto.randomUUID) {
            return crypto.randomUUID();
        }
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            var r = Math.random() * 16 | 0;
            var v = c === 'x' ? r : (r & 0x3 | 0x8);
            return v.toString(16);
        });
    }

    function deviceId() {
        if (window.device && window.device.uuid) {
            return window.device.uuid;
        }
        var id = localStorage.getItem('device_id');
        if (!id) {
            id = uuid();
            localStorage.setItem('device_id', id);
        }
        return id;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    App.utils = {
        uuid: uuid,
        deviceId: deviceId,
        escapeHtml: escapeHtml
    };
})(window.App = window.App || {});
