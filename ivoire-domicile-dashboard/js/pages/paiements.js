function renderPaiements() {
    const container = document.getElementById('pageContainer');
    const db = window.DB || {};
    const paiements = db.paiements || [];
    
    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>
        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Paiements</h2>
            </div>
            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Client</th>
                            <th>Montant</th>
                            <th>Mode</th>
                            <th>Date</th>
                            <th>Statut</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${paiements.map(p => {
                            const client = db.clients?.find(c => c.id === p.client_id);
                            return `
                                <tr>
                                    <td>${p.id}</td>
                                    <td>${client?.nom || 'Inconnu'}</td>
                                    <td>${formatMoney(p.montant)}</td>
                                    <td>${p.mode_paiement}</td>
                                    <td>${formatDate(p.date)}</td>
                                    <td><span class="badge-status ${getStatusBadge(p.statut)}">${p.statut}</span></td>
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
