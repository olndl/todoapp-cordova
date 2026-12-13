# Cordova TODO App

Cordova version of my [Flutter todo app](https://github.com/olndl/todoapp)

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

## Plans
- [ ] Import the project into Monaca Cloud IDE and run it there
- [ ] Build Android/iOS with Monaca

## Screenshots

<img src="screenshots/list.png" width="32%"> <img src="screenshots/edit.png" width="32%"> <img src="screenshots/new.png" width="32%">

## Run

```bash
npm install

npm run browser   # in the browser
npm run android   # needs Android SDK
npm run ios       # needs Xcode
```

The `www` folder can be imported into Monaca as is.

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
