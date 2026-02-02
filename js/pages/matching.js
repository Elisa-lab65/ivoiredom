function renderMatching() {
    document.getElementById('pageContainer').innerHTML = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>
        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Matching Client-Personnel</h2>
            </div>
            <div style="padding: 2rem; text-align: center;">
                <i class="fas fa-handshake" style="font-size: 4rem; color: var(--primary-color);"></i>
                <h3 style="margin-top: 1rem;">Système de Matching</h3>
                <p style="color: var(--text-secondary);">Associez automatiquement les clients aux meilleurs employés</p>
            </div>
        </div>
    `;
}
