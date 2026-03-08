/**
 * Core state management with Proxy-based reactivity.
 * Automatically persists state to localStorage on every nested change.
 */

const STORAGE_KEY = 'ai_core_state_v2';

const initialState = {
    isLoggedIn: false,
    user: null, // { email, state, isAdmin }
    profile: {
        fullName: '',
        idNumber: '',
        address: '',
        dob: ''
    },
    currentLanguage: 'en-IN',
    selectedState: 'All',
    documents: [], // simple vault
    detailedDocuments: [], // { name, type, expiry, path }
    aiMuted: false,
    applications: [], // { user, scheme, date, status }
    users: [], // local shadow of registered users
    isSpeaking: false
};

// Load initial data from localStorage
const storedState = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
const mergedState = { ...initialState, ...storedState };

// Create a deep proxy to detect changes
function createReactiveState(obj, onChange) {
    return new Proxy(obj, {
        get(target, prop) {
            const val = target[prop];
            if (typeof val === 'object' && val !== null) {
                return createReactiveState(val, onChange);
            }
            return val;
        },
        set(target, prop, value) {
            target[prop] = value;
            onChange();
            return true;
        }
    });
}

const persist = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
};

export const appState = createReactiveState(mergedState, persist);

// Helper functions for common state mutations
export const stateActions = {
    login(user, state) {
        appState.isLoggedIn = true;
        appState.user = user;
        appState.selectedState = state;
        
        // Add to users list if not present
        if (!appState.users.find(u => u.email === user.email)) {
            appState.users.push({ ...user, joined: new Date().toISOString() });
        }
    },
    logout() {
        appState.isLoggedIn = false;
        appState.user = null;
    },
    updateDocuments(docs) {
        appState.detailedDocuments = docs;
    },
    addApplication(app) {
        appState.applications.push({ ...app, date: new Date().toISOString(), status: 'Approved' });
    }
};
