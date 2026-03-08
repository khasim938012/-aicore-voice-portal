import { appState, stateActions } from './state.js';

/**
 * Modular Auth Logic
 * Implements "1 Email = 1 Account" rule and registration security.
 */

export const authActions = {
    /**
     * @param {string} email 
     * @param {string} password 
     * @param {string} state 
     * @returns {success: boolean, message: string}
     */
    register(email, password, state) {
        // Strict Validation: 1 Email = 1 Account
        const emailLower = email.toLowerCase().trim();
        const existingUser = appState.users.find(u => u.email.toLowerCase() === emailLower);
        
        if (existingUser) {
            return { success: false, message: "This email is already registered. Only one account per email is permitted." };
        }

        const newUser = {
            email: emailLower,
            password: password, // Mock storage
            state: state,
            joined: new Date().toISOString(),
            isAdmin: emailLower.includes('admin@aicore.com') || emailLower.includes('admin@admin.com')
        };

        appState.users.push(newUser);
        stateActions.login(newUser, state);
        
        return { success: true, message: "Registration successful!" };
    },

    login(email, password) {
        const emailLower = email.toLowerCase().trim();
        const user = appState.users.find(u => u.email.toLowerCase() === emailLower && u.password === password);

        if (user) {
            stateActions.login(user, user.state);
            return { success: true, message: "Welcome back!" };
        }

        return { success: false, message: "Invalid email or password." };
    },

    logout() {
        stateActions.logout();
        window.location.reload();
    }
};
