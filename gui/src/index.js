/**
 * DuckyMod GUI - Entry Point
 */

import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';

import GUI from './containers/gui.jsx';
import rootReducer from './reducers';

import '../src/css/theme.css';

// Create Redux store
const store = createStore(rootReducer, applyMiddleware(thunk));

// Mount app
ReactDOM.render(
    <Provider store={store}>
        <GUI />
    </Provider>,
    document.getElementById('app')
);

console.log('%c🦆 DuckyMod v1.0.0', 'color:#FFD700;font-size:18px;font-weight:900;');
console.log('%cBased on PenguinMod & Scratch', 'color:#FFA500;font-size:12px;');
