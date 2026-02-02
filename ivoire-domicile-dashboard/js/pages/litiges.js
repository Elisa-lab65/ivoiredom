function renderLitiges() {
    const container = document.getElementById('pageContainer');
    const db = window.DB || {};
    const litiges = db.litiges || [];
    
    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>
        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Gestion des Litiges</h2>
            </div>
            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Client</th>
                            <th>Personnel</th>
                            <th>Type</th>
                            <th>Date</th>
                            <th>Statut</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${litiges.map(l => {
                            const client = db.clients?.find(c => c.id === l.client_id);
                            const personnel = db.personnel?.find(p => p.id === l.personnel_id);
                            return `
                                <tr>
                                    <td>${l.id}</td>
                                    <td>${client?.nom || 'Inconnu'}</td>
                                    <td>${personnel?.nom || 'Inconnu'}</td>
                                    <td>${l.type}</td>
                                    <td>${formatDate(l.date_creation)}</td>
                                    <td><span class="badge-status ${getStatusBadge(l.statut)}">${l.statut}</span></td>
                                </tr>
                            `;
                        }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
    
    container.innerHTML = html;
}
