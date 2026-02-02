function renderMissions() {
    const container = document.getElementById('pageContainer');
    const db = window.DB || {};
    const missions = db.missions || [];
    
    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>
        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Missions</h2>
            </div>
            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Client</th>
                            <th>Personnel</th>
                            <th>Service</th>
                            <th>Début</th>
                            <th>Fin</th>
                            <th>Statut</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${missions.map(m => {
                            const client = db.clients?.find(c => c.id === m.client_id);
                            const personnel = db.personnel?.find(p => p.id === m.personnel_id);
                            return `
                                <tr>
                                    <td>${m.id}</td>
                                    <td>${client?.nom || 'Inconnu'}</td>
                                    <td>${personnel?.nom || 'Non assigné'}</td>
                                    <td>${m.type_service}</td>
                                    <td>${formatDate(m.date_debut)}</td>
                                    <td>${m.date_fin ? formatDate(m.date_fin) : '-'}</td>
                                    <td><span class="badge-status ${getStatusBadge(m.statut)}">${m.statut}</span></td>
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
