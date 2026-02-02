function renderLogs() {
    document.getElementById('pageContainer').innerHTML = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>
        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Logs & Audit</h2>
            </div>
            <div style="padding: 2rem; text-align: center;">
                <i class="fas fa-history" style="font-size: 4rem; color: var(--primary-color);"></i>
                <h3 style="margin-top: 1rem;">Historique des Actions</h3>
                <p style="color: var(--text-secondary);">Suivez toutes les activités du système</p>
            </div>
        </div>
    `;
}
