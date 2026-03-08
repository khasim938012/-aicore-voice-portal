/**
 * Render Engine
 * Standardized logic for creating premium UI components.
 */

export const renderEngine = {
    /**
     * Unified Card Generator
     */
    /**
     * Skill Card Generator
     */
    createSkillCard(title, desc, iconUrl, tags = []) {
        const card = document.createElement('div');
        card.className = 'card skills-card fade-in';
        card.innerHTML = `
            <img src="${iconUrl}" alt="${title}">
            <h3 class="card-title">${title}</h3>
            <p class="card-desc" style="margin-bottom: 8px;">${desc}</p>
            <div class="badge-row">
                ${tags.map(t => `<span class="badge ${t === '100% FREE' ? 'free' : ''}">${t}</span>`).join('')}
            </div>
            <button class="neon-button blue" style="width:100%;">
                ENROLL FOR FREE
            </button>
        `;
        return card;
    },

    /**
     * Standard Action Card
     */
    createActionCard(title, desc, actionLabel = 'VIEW DETAILS') {
        const card = document.createElement('div');
        card.className = 'card fade-in';
        card.innerHTML = `
            <h3 class="card-title" style="font-size: 20px;">${title}</h3>
            <p class="card-desc">${desc}</p>
            <button class="neon-button" style="width: 100%; margin-top: auto;">
                ${actionLabel}
            </button>
        `;
        return card;
    },

    /**
     * Notification Generator
     */
    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed; top: 20px; right: 20px; z-index: 2000;
            padding: 16px 24px; border-radius: 12px; font-weight: 600;
            background: ${type === 'success' ? 'var(--success)' : 'var(--error)'};
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
            animation: slideInRight 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        `;
        toast.innerText = message;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    },

    /**
     * AI Orb Interaction
     */
    updateOrbState(isListening) {
        const orb = document.getElementById('global-ai-orb');
        if (!orb) return;
        if (isListening) {
            orb.classList.add('listening');
            orb.style.boxShadow = '0 0 40px var(--accent)';
        } else {
            orb.classList.remove('listening');
            orb.style.boxShadow = 'none';
        }
    }
};
