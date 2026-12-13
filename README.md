# Cordova TODO App

Cordova version of my [Flutter todo app](https://github.com/olndl/todoapp). Plain HTML/CSS/JS, no frameworks and no build step.

## Features
- [x] Add, edit and delete tasks
- [x] Priority: none / low / !! high
- [x] Deadline with the native date picker
- [x] Mark as done, counter of completed tasks
- [x] Hide / show completed tasks
- [x] Offline, data is stored in `localStorage`
- [x] Russian and English (by system language)
- [x] Night theme (follows the system)
- [x] Android back button

## Run

```bash
npm install

npm run browser   # in the browser
npm run android   # needs Android SDK
npm run ios       # needs Xcode
```

Or just open `www/index.html` in a browser.

The `www` folder can also be imported into Monaca as is.

## Structure

```
www/
  index.html
  css/app.css
  js/
    utils.js        uuid, device id, html escape
    i18n.js         strings ru/en, date format
    storage.js      localStorage wrapper
    store.js        todos state
    router.js       hash router (#/, #/new, #/edit/:id)
    views/list.js   list screen
    views/form.js   add/edit screen
    app.js          start
```
