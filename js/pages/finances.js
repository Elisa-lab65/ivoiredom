// Page Rapports Financiers

function renderFinances() {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};

    const paiements = db.paiements ? Object.values(db.paiements) : [];
    const missions = db.missions ? Object.values(db.missions) : [];

    // --- Calculs financiers ---
    const paiementsPayes = paiements.filter(p => p.statut === 'Pay\u00e9');
    const paiementsEnAttente = paiements.filter(p => p.statut === 'En attente');

    const totalRevenus = paiementsPayes.reduce((sum, p) => sum + p.montant, 0);
    const totalEnAttente = paiementsEnAttente.reduce((sum, p) => sum + p.montant, 0);
    const totalGlobal = paiements.reduce((sum, p) => sum + p.montant, 0);

    // Revenus par type de paiement
    const revenusParType = {};
    paiements.forEach(p => {
        if (!revenusParType[p.type]) {
            revenusParType[p.type] = { total: 0, paye: 0, enAttente: 0, count: 0 };
        }
        revenusParType[p.type].total += p.montant;
        revenusParType[p.type].count++;
        if (p.statut === 'Pay\u00e9') {
            revenusParType[p.type].paye += p.montant;
        } else {
            revenusParType[p.type].enAttente += p.montant;
        }
    });

    // Commissions totales depuis les missions
    const totalCommissionMiseRelation = missions.reduce((sum, m) => sum + (m.commissionMiseRelation || 0), 0);
    const totalFraisTransport = missions.reduce((sum, m) => sum + (m.fraisTransport || 0), 0);
    const totalCommissionFonctionnement = missions.reduce((sum, m) => sum + (m.commissionFonctionnement || 0), 0);
    const totalCommissions = totalCommissionMiseRelation + totalFraisTransport + totalCommissionFonctionnement;

    // Masse salariale
    const totalSalaires = missions.filter(m => m.statut === 'Active').reduce((sum, m) => sum + (m.salaireFixe || 0), 0);

    // Revenus par mission
    const revenusParMission = {};
    paiements.forEach(p => {
        if (!revenusParMission[p.missionId]) {
            const mission = db.missions ? db.missions[p.missionId] : null;
            revenusParMission[p.missionId] = {
                mission: mission,
                total: 0,
                paye: 0,
                enAttente: 0,
                paiements: []
            };
        }
        revenusParMission[p.missionId].total += p.montant;
        if (p.statut === 'Pay\u00e9') {
            revenusParMission[p.missionId].paye += p.montant;
        } else {
            revenusParMission[p.missionId].enAttente += p.montant;
        }
        revenusParMission[p.missionId].paiements.push(p);
    });

    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>

        <!-- ========== INDICATEURS PRINCIPAUX ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-chart-line section-icon"></i>
                    <h2 class="section-title">Vue d'ensemble</h2>
                </div>
            </div>
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-header">
                        <div>
                            <div class="stat-title">Revenus Encaiss\u00e9s</div>
                            <div class="stat-value">${formatMoney(totalRevenus)}</div>
                        </div>
                        <div class="stat-icon success">
                            <i class="fas fa-check-circle"></i>
                        </div>
                    </div>
                    <div class="stat-change positive">
                        <i class="fas fa-receipt"></i>
                        <span>${paiementsPayes.length} paiement(s) valid\u00e9(s)</span>
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <div>
                            <div class="stat-title">En Attente</div>
                            <div class="stat-value">${formatMoney(totalEnAttente)}</div>
                        </div>
                        <div class="stat-icon warning">
                            <i class="fas fa-clock"></i>
                        </div>
                    </div>
                    <div class="stat-change ${paiementsEnAttente.length > 0 ? 'negative' : 'positive'}">
                        <i class="fas fa-hourglass-half"></i>
                        <span>${paiementsEnAttente.length} paiement(s) en attente</span>
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <div>
                            <div class="stat-title">Total G\u00e9n\u00e9ral</div>
                            <div class="stat-value">${formatMoney(totalGlobal)}</div>
                        </div>
                        <div class="stat-icon primary">
                            <i class="fas fa-coins"></i>
                        </div>
                    </div>
                    <div class="stat-change positive">
                        <i class="fas fa-file-invoice"></i>
                        <span>${paiements.length} paiement(s) au total</span>
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-header">
                        <div>
                            <div class="stat-title">Masse Salariale Active</div>
                            <div class="stat-value">${formatMoney(totalSalaires)}</div>
                        </div>
                        <div class="stat-icon info">
                            <i class="fas fa-users"></i>
                        </div>
                    </div>
                    <div class="stat-change positive">
                        <i class="fas fa-briefcase"></i>
                        <span>${missions.filter(m => m.statut === 'Active').length} mission(s) active(s)</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- ========== REPARTITION DES COMMISSIONS ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-percentage section-icon"></i>
                    <h2 class="section-title">R\u00e9partition des Commissions</h2>
                </div>
            </div>
            <div class="detail-grid">
                <div class="detail-card">
                    <div class="detail-card-header">
                        <i class="fas fa-handshake"></i>
                        <h3>Commissions par Cat\u00e9gorie</h3>
                    </div>
                    <div class="detail-card-body">
                        <div class="detail-list-item">
                            <div class="detail-list-icon success">
                                <i class="fas fa-link"></i>
                            </div>
                            <div class="detail-list-content">
                                <p class="detail-list-title">Commission Mise en Relation</p>
                                <p class="detail-list-sub">Frais de mise en contact client-personnel</p>
                            </div>
                            <strong>${formatMoney(totalCommissionMiseRelation)}</strong>
                        </div>
                        <div class="detail-list-item">
                            <div class="detail-list-icon info">
                                <i class="fas fa-car"></i>
                            </div>
                            <div class="detail-list-content">
                                <p class="detail-list-title">Frais de Transport</p>
                                <p class="detail-list-sub">D\u00e9placement du personnel</p>
                            </div>
                            <strong>${formatMoney(totalFraisTransport)}</strong>
                        </div>
                        <div class="detail-list-item">
                            <div class="detail-list-icon warning">
                                <i class="fas fa-cogs"></i>
                            </div>
                            <div class="detail-list-content">
                                <p class="detail-list-title">Commission Fonctionnement</p>
                                <p class="detail-list-sub">20% du salaire mensuel</p>
                            </div>
                            <strong>${formatMoney(totalCommissionFonctionnement)}</strong>
                        </div>
                        <div class="detail-list-item" style="border-top: 2px solid var(--border-color); padding-top: 1rem; margin-top: 0.5rem;">
                            <div class="detail-list-icon primary">
                                <i class="fas fa-calculator"></i>
                            </div>
                            <div class="detail-list-content">
                                <p class="detail-list-title"><strong>Total Commissions</strong></p>
                            </div>
                            <strong style="color: var(--primary-color);">${formatMoney(totalCommissions)}</strong>
                        </div>
                    </div>
                </div>

                <!-- Revenus par type de paiement -->
                <div class="detail-card">
                    <div class="detail-card-header">
                        <i class="fas fa-tags"></i>
                        <h3>Revenus par Type de Paiement</h3>
                    </div>
                    <div class="detail-card-body">
                        ${Object.keys(revenusParType).length === 0
                            ? '<p class="detail-empty-text">Aucun paiement enregistr\u00e9</p>'
                            : Object.entries(revenusParType).map(([type, data]) => {
                                const pourcentage = totalGlobal > 0 ? ((data.total / totalGlobal) * 100).toFixed(1) : 0;
                                return `
                                    <div class="detail-list-item">
                                        <div class="detail-list-content" style="flex: 1;">
                                            <p class="detail-list-title">${type}</p>
                                            <p class="detail-list-sub">${data.count} paiement(s) - ${pourcentage}% du total</p>
                                            <div style="background: var(--bg-tertiary); border-radius: 4px; height: 6px; margin-top: 0.5rem; overflow: hidden;">
                                                <div style="background: var(--primary-color); height: 100%; width: ${pourcentage}%; border-radius: 4px;"></div>
                                            </div>
                                        </div>
                                        <div style="text-align: right; min-width: 120px;">
                                            <p><strong>${formatMoney(data.total)}</strong></p>
                                            <p class="detail-list-sub" style="font-size: 0.75rem;">
                                                <span style="color: var(--success-color);">${formatMoney(data.paye)}</span> /
                                                <span style="color: var(--warning-color);">${formatMoney(data.enAttente)}</span>
                                            </p>
                                        </div>
                                    </div>
                                `;
                            }).join('')
                        }
                    </div>
                </div>
            </div>
        </div>

        <!-- ========== DETAIL PAR MISSION ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-briefcase section-icon"></i>
                    <h2 class="section-title">D\u00e9tail par Mission</h2>
                </div>
            </div>
            <div class="table-container">
                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Mission</th>
                                <th>Client</th>
                                <th>Personnel</th>
                                <th>Salaire</th>
                                <th>Pay\u00e9</th>
                                <th>En attente</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${Object.keys(revenusParMission).length === 0
                                ? '<tr><td colspan="7" class="text-center">Aucune donn\u00e9e financi\u00e8re</td></tr>'
                                : Object.entries(revenusParMission).map(([missionId, data]) => {
                                    const m = data.mission;
                                    return `
                                        <tr>
                                            <td>
                                                <div class="user-cell">
                                                    <div class="user-avatar" style="background: linear-gradient(135deg, #0ea5e9, #38bdf8);">
                                                        <i class="fas fa-briefcase" style="font-size: 0.8rem;"></i>
                                                    </div>
                                                    <div>
                                                        <div class="user-name">${m ? m.poste : missionId}</div>
                                                        <div class="user-sub">${m ? m.typeMission : ''}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>${m ? m.clientNom : '-'}</td>
                                            <td>${m ? m.personnelNom : '-'}</td>
                                            <td>${m ? formatMoney(m.salaireFixe) : '-'}</td>
                                            <td><span style="color: var(--success-color); font-weight: 600;">${formatMoney(data.paye)}</span></td>
                                            <td><span style="color: var(--warning-color); font-weight: 600;">${formatMoney(data.enAttente)}</span></td>
                                            <td><strong>${formatMoney(data.total)}</strong></td>
                                        </tr>
                                    `;
                                }).join('')
                            }
                        </tbody>
                        <tfoot>
                            <tr style="font-weight: 700; background: var(--bg-secondary);">
                                <td colspan="4" style="text-align: right;">TOTAUX</td>
                                <td><span style="color: var(--success-color);">${formatMoney(totalRevenus)}</span></td>
                                <td><span style="color: var(--warning-color);">${formatMoney(totalEnAttente)}</span></td>
                                <td>${formatMoney(totalGlobal)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </div>

        <!-- ========== HISTORIQUE DES PAIEMENTS ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-history section-icon"></i>
                    <h2 class="section-title">Historique des Paiements</h2>
                </div>
            </div>
            <div class="table-container">
                <div class="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>Paiement</th>
                                <th>Client</th>
                                <th>Montant</th>
                                <th>Date</th>
                                <th>Statut</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${paiements.length === 0
                                ? '<tr><td colspan="5" class="text-center">Aucun paiement enregistr\u00e9</td></tr>'
                                : paiements.map(p => {
                                    const client = db.clients ? db.clients[p.clientId] : null;
                                    const statusClass = p.statut === 'Pay\u00e9' ? 'success' : 'warning';
                                    const dateAffichee = p.datePaiement || p.dateCreation;
                                    return `
                                        <tr>
                                            <td>
                                                <div class="user-cell">
                                                    <div class="user-avatar" style="background: linear-gradient(135deg, #f97316, #fb923c);">
                                                        <i class="fas fa-money-bill-wave" style="font-size: 0.8rem;"></i>
                                                    </div>
                                                    <div>
                                                        <div class="user-name">${p.type}</div>
                                                        <div class="user-sub">${p.id}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>${client ? client.nomComplet : 'Inconnu'}</td>
                                            <td><strong>${formatMoney(p.montant)}</strong></td>
                                            <td>${dateAffichee ? formatDate(dateAffichee) : '-'}</td>
                                            <td><span class="badge-status ${statusClass}">${p.statut}</span></td>
                                        </tr>
                                    `;
                                }).join('')
                            }
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}
