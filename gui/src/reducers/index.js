/**
 * DuckyMod Redux Reducers
 */

import { combineReducers } from 'redux';

// ─── Initial States ───────────────────────────────────────────────────────────

const initialEditorState = {
    activeTab:    'blocks',   // 'blocks' | 'costumes' | 'sounds'
    isFullScreen: false,
    isPlayerOnly: false,
};

const initialProjectState = {
    projectTitle:  'DuckyMod Project',
    projectId:     null,
    isLoading:     false,
    isSaving:      false,
    hasUnsaved:    false,
};

const initialVMState = {
    running:    false,
    turboMode:  false,
    frameRate:  30,
};

const initialUIState = {
    theme:       'yellow',
    sidebarOpen: true,
    alerts:      [],
};

// ─── Reducers ─────────────────────────────────────────────────────────────────

function editorReducer (state = initialEditorState, action) {
    switch (action.type) {
    case 'SET_ACTIVE_TAB':
        return { ...state, activeTab: action.tab };
    case 'TOGGLE_FULLSCREEN':
        return { ...state, isFullScreen: !state.isFullScreen };
    case 'SET_PLAYER_ONLY':
        return { ...state, isPlayerOnly: action.value };
    default:
        return state;
    }
}

function projectReducer (state = initialProjectState, action) {
    switch (action.type) {
    case 'SET_PROJECT_TITLE':
        return { ...state, projectTitle: action.title, hasUnsaved: true };
    case 'SET_PROJECT_ID':
        return { ...state, projectId: action.id };
    case 'SET_LOADING':
        return { ...state, isLoading: action.value };
    case 'SET_SAVING':
        return { ...state, isSaving: action.value };
    case 'MARK_SAVED':
        return { ...state, hasUnsaved: false };
    default:
        return state;
    }
}

function vmReducer (state = initialVMState, action) {
    switch (action.type) {
    case 'SET_RUNNING':
        return { ...state, running: action.value };
    case 'SET_TURBO':
        return { ...state, turboMode: action.value };
    case 'SET_FRAMERATE':
        return { ...state, frameRate: action.fps };
    default:
        return state;
    }
}

function uiReducer (state = initialUIState, action) {
    switch (action.type) {
    case 'SET_THEME':
        return { ...state, theme: action.theme };
    case 'TOGGLE_SIDEBAR':
        return { ...state, sidebarOpen: !state.sidebarOpen };
    case 'ADD_ALERT':
        return { ...state, alerts: [...state.alerts, action.alert] };
    case 'REMOVE_ALERT':
        return { ...state, alerts: state.alerts.filter(a => a.id !== action.id) };
    default:
        return state;
    }
}

// ─── Root Reducer ─────────────────────────────────────────────────────────────

const rootReducer = combineReducers({
    editor:  editorReducer,
    project: projectReducer,
    vm:      vmReducer,
    ui:      uiReducer,
});

export default rootReducer;

// ─── Action Creators ──────────────────────────────────────────────────────────

export const setActiveTab    = tab   => ({ type: 'SET_ACTIVE_TAB', tab });
export const toggleFullscreen = ()   => ({ type: 'TOGGLE_FULLSCREEN' });
export const setProjectTitle = title => ({ type: 'SET_PROJECT_TITLE', title });
export const setTurboMode    = val   => ({ type: 'SET_TURBO', value: val });
export const setFrameRate    = fps   => ({ type: 'SET_FRAMERATE', fps });
export const setTheme        = theme => ({ type: 'SET_THEME', theme });

export const addAlert = (message, type = 'info') => dispatch => {
    const id = Math.random().toString(36).slice(2);
    dispatch({ type: 'ADD_ALERT', alert: { id, message, type } });
    setTimeout(() => dispatch({ type: 'REMOVE_ALERT', id }), 4000);
};
