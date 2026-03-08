import '../style.css';
import { appState } from './core/state.js';
import { aiVoice } from './core/voiceService.js';
import { views } from './ui/views.js';
import { aiLearningEngine } from './core/aiEngine.js';

/**
 * AICORE 2.0 Main Entry Point
 */

async function init() {
    console.log("AICORE 2.0 Booting...");
    
    // Expose aiVoice for inline handlers
    window.aiVoiceRef = aiVoice;

    // Attach Global Self-Learning AI Error Handler
    window.onerror = function(message, source, lineno, colno, error) {
        return aiLearningEngine.analyzeError(message, source, lineno, colno, error);
    };

    window.addEventListener('unhandledrejection', function(event) {
        aiLearningEngine.analyzeError(event.reason.message || event.reason, 'promise', 0, 0, event.reason);
        event.preventDefault(); // Suppress default
    });

    // Secret developer shortcut to test AI healing (Press Shift+A)
    document.addEventListener('keydown', (e) => {
        if(e.shiftKey && e.key === 'A') {
            aiLearningEngine.triggerSimulatedFailure();
        }
    });

    // Initialize Voice Assistant
    if (appState.isLoggedIn) {
        aiVoice.init();
        views.renderDashboardShell();
    } else {
        views.renderAuth();
    }

    // Global Event Listeners
    window.addEventListener('aicore-nav', (e) => {
        const targetView = e.detail;
        views.loadView(targetView);
        
        // Update active sidebar state visually
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.view === targetView) {
                item.classList.add('active');
            }
        });
    });

    // Handle Mic Toggle
    window.addEventListener('click', (e) => {
        if (e.target.closest('#global-ai-orb') || e.target.closest('#home-mic')) {
            aiVoice.toggleMute();
        }
    });

    // Sync Text Input with Command Router
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const input = document.getElementById('ai-text-input');
            if (input && document.activeElement === input && input.value.trim()) {
                const text = input.value.trim();
                if (window.addChatMessage) window.addChatMessage('user', text);
                aiVoice.handleCommand(text);
                input.value = '';
            }
        }
    });

    // Smart Alerts Engine
    if (appState.isLoggedIn) {
        checkExpiryAlerts();
    }
}

function checkExpiryAlerts() {
    const today = new Date();
    appState.detailedDocuments.forEach(doc => {
        const expiry = new Date(doc.expiry);
        const diffDays = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
        
        if (diffDays <= 30 && diffDays > 0) {
            views.showSmartAlert(`Warning: Your ${doc.name} expires in ${diffDays} days! Update it in the Vault.`);
        } else if (diffDays <= 0) {
            views.showSmartAlert(`CRITICAL: Your ${doc.name} has EXPIRED! Renew immediately to avoid rejection.`, 'error');
        }
    });
}

// Boot application
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
