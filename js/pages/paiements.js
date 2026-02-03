// Page Paiements

let paiementFilters = {
    search: '',
    statut: '',
    type: ''
};

function renderPaiements() {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};
    const allPaiements = db.paiements ? Object.values(db.paiements) : [];

    // Extraire les types uniques pour le filtre
    const types = [...new Set(allPaiements.map(p => p.type))].sort();

    // Appliquer les filtres
    const paiements = allPaiements.filter(paiement => {
        const client = db.clients ? db.clients[paiement.clientId] : null;
        const clientNom = client ? client.nomComplet : '';
        const matchSearch = !paiementFilters.search ||
            paiement.id.toLowerCase().includes(paiementFilters.search.toLowerCase()) ||
            paiement.type.toLowerCase().includes(paiementFilters.search.toLowerCase()) ||
            clientNom.toLowerCase().includes(paiementFilters.search.toLowerCase());
        const matchStatut = !paiementFilters.statut || paiement.statut === paiementFilters.statut;
        const matchType = !paiementFilters.type || paiement.type === paiementFilters.type;
        return matchSearch && matchStatut && matchType;
    });

    const hasActiveFilters = paiementFilters.search || paiementFilters.statut || paiementFilters.type;

    // Calculs
    const totalPaye = allPaiements.filter(p => p.statut === 'Pay\u00e9').reduce((sum, p) => sum + p.montant, 0);
    const totalEnAttente = allPaiements.filter(p => p.statut === 'En attente').reduce((sum, p) => sum + p.montant, 0);

    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>

        <!-- Stats paiements -->
        <div class="stats-grid" style="margin-bottom: 1.5rem;">
            <div class="stat-card">
                <div class="stat-header">
                    <div>
                        <div class="stat-title">Total Pay\u00e9</div>
                        <div class="stat-value">${formatMoney(totalPaye)}</div>
                    </div>
                    <div class="stat-icon success">
                        <i class="fas fa-check-circle"></i>
                    </div>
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
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div>
                        <div class="stat-title">Nombre de Paiements</div>
                        <div class="stat-value">${allPaiements.length}</div>
                    </div>
                    <div class="stat-icon primary">
                        <i class="fas fa-receipt"></i>
                    </div>
                </div>
            </div>
        </div>

        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Liste des Paiements</h2>
                <div class="table-actions">
                    <span class="table-count">${hasActiveFilters ? paiements.length + ' / ' + allPaiements.length : allPaiements.length} paiement(s)</span>
                </div>
            </div>

            <!-- Barre de filtres -->
            <div class="filters-bar">
                <div class="filter-search">
                    <i class="fas fa-search"></i>
                    <input type="text" id="paiementSearch" class="filter-input" placeholder="Rechercher par ID, type ou client..." value="${paiementFilters.search}">
                </div>
                <div class="filter-group">
                    <select id="filterPaiementStatut" class="filter-select">
                        <option value="">Tous les statuts</option>
                        <option value="Pay\u00e9" ${paiementFilters.statut === 'Pay\u00e9' ? 'selected' : ''}>Pay\u00e9</option>
                        <option value="En attente" ${paiementFilters.statut === 'En attente' ? 'selected' : ''}>En attente</option>
                    </select>
                    <select id="filterPaiementType" class="filter-select">
                        <option value="">Tous les types</option>
                        ${types.map(t => `<option value="${t}" ${paiementFilters.type === t ? 'selected' : ''}>${t}</option>`).join('')}
                    </select>
                    ${hasActiveFilters ? `
                        <button class="btn-filter-reset" id="resetPaiementFilters" title="R\u00e9initialiser les filtres">
                            <i class="fas fa-times"></i>
                            R\u00e9initialiser
                        </button>
                    ` : ''}
                </div>
            </div>

            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Paiement</th>
                            <th>Client</th>
                            <th>Mission</th>
                            <th>Montant</th>
                            <th>Date</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${paiements.length === 0
                            ? '<tr><td colspan="7" class="text-center">Aucun paiement trouv\u00e9</td></tr>'
                            : paiements.map(paiement => {
                                const client = db.clients ? db.clients[paiement.clientId] : null;
                                const mission = db.missions ? db.missions[paiement.missionId] : null;
                                const statusClass = paiement.statut === 'Pay\u00e9' ? 'success' : 'warning';
                                const dateAffichee = paiement.datePaiement || paiement.dateCreation;
                                return `
                                    <tr class="clickable-row" onclick="viewPaiementDetail('${paiement.id}')">
                                        <td>
                                            <div class="user-cell">
                                                <div class="user-avatar" style="background: linear-gradient(135deg, #f97316, #fb923c);">
                                                    <i class="fas fa-money-bill-wave" style="font-size: 0.8rem;"></i>
                                                </div>
                                                <div>
                                                    <div class="user-name">${paiement.type}</div>
                                                    <div class="user-sub">${paiement.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>${client ? client.nomComplet : 'Inconnu'}</td>
                                        <td>${mission ? mission.poste : paiement.missionId}</td>
                                        <td><strong>${formatMoney(paiement.montant)}</strong></td>
                                        <td>${dateAffichee ? formatDate(dateAffichee) : '-'}</td>
                                        <td><span class="badge-status ${statusClass}">${paiement.statut}</span></td>
                                        <td>
                                            <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); viewPaiementDetail('${paiement.id}')">
                                                <i class="fas fa-eye"></i>
                                                D\u00e9tails
                                            </button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')
                        }
                    </tbody>
                </table>
            </div>
        </div>
    `;

    container.innerHTML = html;
    setupPaiementFilters();
}

function setupPaiementFilters() {
    const searchInput = document.getElementById('paiementSearch');
    const filterStatut = document.getElementById('filterPaiementStatut');
    const filterType = document.getElementById('filterPaiementType');
    const resetBtn = document.getElementById('resetPaiementFilters');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            paiementFilters.search = e.target.value;
            renderPaiements();
            const newInput = document.getElementById('paiementSearch');
            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(newInput.value.length, newInput.value.length);
            }
        });
    }

    if (filterStatut) {
        filterStatut.addEventListener('change', (e) => {
            paiementFilters.statut = e.target.value;
            renderPaiements();
        });
    }

    if (filterType) {
        filterType.addEventListener('change', (e) => {
            paiementFilters.type = e.target.value;
            renderPaiements();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            paiementFilters = { search: '', statut: '', type: '' };
            renderPaiements();
        });
    }
}

// ========== PAGE DETAIL PAIEMENT ==========

function viewPaiementDetail(paiementId) {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};

    const paiement = db.paiements ? db.paiements[paiementId] : null;
    if (!paiement) {
        container.innerHTML = `
            <button class="btn-back" onclick="renderPaiements()">
                <i class="fas fa-arrow-left"></i>
                Retour \u00e0 la liste
            </button>
            <div class="detail-empty">
                <i class="fas fa-money-check-alt"></i>
                <h3>Paiement introuvable</h3>
                <p>Ce paiement n'existe pas ou a \u00e9t\u00e9 supprim\u00e9.</p>
            </div>
        `;
        return;
    }

    const client = db.clients ? db.clients[paiement.clientId] : null;
    const mission = db.missions ? db.missions[paiement.missionId] : null;
    const admin = paiement.adminValidateur && db.admins ? db.admins[paiement.adminValidateur] : null;

    const statusClass = paiement.statut === 'Pay\u00e9' ? 'success' : 'warning';
    const dateAffichee = paiement.datePaiement || paiement.dateCreation;

    // Mettre a jour le titre
    const pageTitleEl = document.getElementById('pageTitle');
    if (pageTitleEl) pageTitleEl.textContent = 'Paiement - ' + paiement.id;

    const html = `
        <button class="btn-back" onclick="renderPaiements(); document.getElementById('pageTitle').textContent='Paiements';">
            <i class="fas fa-arrow-left"></i>
            Retour \u00e0 la liste des paiements
        </button>

        <!-- En-tete paiement -->
        <div class="detail-profile-card">
            <div class="detail-profile-header">
                <div class="detail-avatar large" style="background: linear-gradient(135deg, #f97316, #fb923c);">
                    <i class="fas fa-money-bill-wave"></i>
                </div>
                <div class="detail-profile-info">
                    <h2 class="detail-profile-name">${paiement.type}</h2>
                    <p class="detail-profile-username">${paiement.id}</p>
                    <div class="detail-profile-badges">
                        <span class="badge-status ${statusClass}">${paiement.statut}</span>
                    </div>
                </div>
            </div>
            <div class="detail-profile-stats">
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${formatMoney(paiement.montant)}</span>
                    <span class="detail-stat-mini-label">Montant</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${dateAffichee ? formatDate(dateAffichee) : '-'}</span>
                    <span class="detail-stat-mini-label">Date</span>
                </div>
            </div>
        </div>

        <!-- Informations detaillees -->
        <div class="detail-grid">
            <!-- Infos paiement -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-info-circle"></i>
                    <h3>Informations du Paiement</h3>
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">ID</span>
                        <span class="detail-value">${paiement.id}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Type</span>
                        <span class="detail-value">${paiement.type}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Montant</span>
                        <span class="detail-value"><strong>${formatMoney(paiement.montant)}</strong></span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Statut</span>
                        <span class="detail-value"><span class="badge-status ${statusClass}">${paiement.statut}</span></span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Date</span>
                        <span class="detail-value">${dateAffichee ? formatDate(dateAffichee) : '-'}</span>
                    </div>
                    ${admin ? `
                    <div class="detail-row">
                        <span class="detail-label">Valid\u00e9 par</span>
                        <span class="detail-value">${admin.prenom} ${admin.nom}</span>
                    </div>
                    ` : ''}
                </div>
            </div>

            <!-- Client & Mission -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-link"></i>
                    <h3>Client & Mission</h3>
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">Client</span>
                        <span class="detail-value">${client ? client.nomComplet : 'Inconnu'}</span>
                    </div>
                    ${client ? `
                    <div class="detail-row">
                        <span class="detail-label">WhatsApp</span>
                        <span class="detail-value">${client.whatsapp}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Localisation</span>
                        <span class="detail-value">${client.quartier}, ${client.ville}</span>
                    </div>
                    ` : ''}
                    <div class="detail-row">
                        <span class="detail-label">Mission</span>
                        <span class="detail-value">${mission ? mission.poste + ' - ' + mission.personnelNom : paiement.missionId}</span>
                    </div>
                    ${mission ? `
                    <div class="detail-row">
                        <span class="detail-label">Type mission</span>
                        <span class="detail-value">${mission.typeMission}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Salaire mission</span>
                        <span class="detail-value">${formatMoney(mission.salaireFixe)}</span>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}
