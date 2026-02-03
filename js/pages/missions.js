// Page Missions

let missionFilters = {
    search: '',
    statut: '',
    poste: ''
};

function renderMissions() {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};
    const allMissions = db.missions ? Object.values(db.missions) : [];

    // Extraire les postes uniques pour le filtre
    const postes = [...new Set(allMissions.map(m => m.poste))].sort();

    // Appliquer les filtres
    const missions = allMissions.filter(mission => {
        const matchSearch = !missionFilters.search ||
            mission.clientNom.toLowerCase().includes(missionFilters.search.toLowerCase()) ||
            mission.personnelNom.toLowerCase().includes(missionFilters.search.toLowerCase()) ||
            mission.poste.toLowerCase().includes(missionFilters.search.toLowerCase());
        const matchStatut = !missionFilters.statut || mission.statut === missionFilters.statut;
        const matchPoste = !missionFilters.poste || mission.poste === missionFilters.poste;
        return matchSearch && matchStatut && matchPoste;
    });

    const hasActiveFilters = missionFilters.search || missionFilters.statut || missionFilters.poste;

    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>
        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Liste des Missions</h2>
                <div class="table-actions">
                    <span class="table-count">${hasActiveFilters ? missions.length + ' / ' + allMissions.length : allMissions.length} mission(s)</span>
                </div>
            </div>

            <!-- Barre de filtres -->
            <div class="filters-bar">
                <div class="filter-search">
                    <i class="fas fa-search"></i>
                    <input type="text" id="missionSearch" class="filter-input" placeholder="Rechercher par client, personnel ou poste..." value="${missionFilters.search}">
                </div>
                <div class="filter-group">
                    <select id="filterMissionStatut" class="filter-select">
                        <option value="">Tous les statuts</option>
                        <option value="Active" ${missionFilters.statut === 'Active' ? 'selected' : ''}>Active</option>
                        <option value="Termin\u00e9e" ${missionFilters.statut === 'Termin\u00e9e' ? 'selected' : ''}>Termin\u00e9e</option>
                        <option value="Annul\u00e9e" ${missionFilters.statut === 'Annul\u00e9e' ? 'selected' : ''}>Annul\u00e9e</option>
                    </select>
                    <select id="filterMissionPoste" class="filter-select">
                        <option value="">Tous les postes</option>
                        ${postes.map(p => `<option value="${p}" ${missionFilters.poste === p ? 'selected' : ''}>${p}</option>`).join('')}
                    </select>
                    ${hasActiveFilters ? `
                        <button class="btn-filter-reset" id="resetMissionFilters" title="R\u00e9initialiser les filtres">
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
                            <th>Mission</th>
                            <th>Client</th>
                            <th>Personnel</th>
                            <th>Mode de travail</th>
                            <th>Salaire</th>
                            <th>D\u00e9but</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${missions.length === 0
                            ? '<tr><td colspan="8" class="text-center">Aucune mission trouv\u00e9e</td></tr>'
                            : missions.map(mission => {
                                const statusClass = mission.statut === 'Active' ? 'success' : mission.statut === 'Termin\u00e9e' ? 'info' : 'danger';
                                return `
                                    <tr class="clickable-row" onclick="viewMissionDetail('${mission.id}')">
                                        <td>
                                            <div class="user-cell">
                                                <div class="user-avatar" style="background: linear-gradient(135deg, #0ea5e9, #38bdf8);">
                                                    <i class="fas fa-briefcase" style="font-size: 0.8rem;"></i>
                                                </div>
                                                <div>
                                                    <div class="user-name">${mission.poste}</div>
                                                    <div class="user-sub">${mission.typeMission}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>${mission.clientNom}</td>
                                        <td>${mission.personnelNom}</td>
                                        <td>${mission.modeTravail}</td>
                                        <td>${formatMoney(mission.salaireFixe)}</td>
                                        <td>${formatDate(mission.dateDebut)}</td>
                                        <td><span class="badge-status ${statusClass}">${mission.statut}</span></td>
                                        <td>
                                            <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); viewMissionDetail('${mission.id}')">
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
    setupMissionFilters();
}

function setupMissionFilters() {
    const searchInput = document.getElementById('missionSearch');
    const filterStatut = document.getElementById('filterMissionStatut');
    const filterPoste = document.getElementById('filterMissionPoste');
    const resetBtn = document.getElementById('resetMissionFilters');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            missionFilters.search = e.target.value;
            renderMissions();
            const newInput = document.getElementById('missionSearch');
            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(newInput.value.length, newInput.value.length);
            }
        });
    }

    if (filterStatut) {
        filterStatut.addEventListener('change', (e) => {
            missionFilters.statut = e.target.value;
            renderMissions();
        });
    }

    if (filterPoste) {
        filterPoste.addEventListener('change', (e) => {
            missionFilters.poste = e.target.value;
            renderMissions();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            missionFilters = { search: '', statut: '', poste: '' };
            renderMissions();
        });
    }
}

// ========== PAGE DETAIL MISSION ==========

function viewMissionDetail(missionId) {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};

    const mission = db.missions ? db.missions[missionId] : null;
    if (!mission) {
        container.innerHTML = `
            <button class="btn-back" onclick="renderMissions()">
                <i class="fas fa-arrow-left"></i>
                Retour \u00e0 la liste
            </button>
            <div class="detail-empty">
                <i class="fas fa-briefcase"></i>
                <h3>Mission introuvable</h3>
                <p>Cette mission n'existe pas ou a \u00e9t\u00e9 supprim\u00e9e.</p>
            </div>
        `;
        return;
    }

    // Recuperer le client et le personnel
    const client = db.clients ? db.clients[mission.clientId] : null;
    const personnel = db.personnel ? db.personnel[mission.personnelId] : null;

    // Recuperer les paiements lies
    const paiements = db.paiements ? Object.values(db.paiements).filter(p => p.missionId === missionId) : [];
    const totalPaye = paiements.filter(p => p.statut === 'Pay\u00e9').reduce((sum, p) => sum + p.montant, 0);

    // Recuperer les litiges lies
    const litiges = db.litiges ? Object.values(db.litiges).filter(l => l.missionId === missionId) : [];

    const statusClass = mission.statut === 'Active' ? 'success' : mission.statut === 'Termin\u00e9e' ? 'info' : 'danger';

    // Mettre a jour le titre
    const pageTitleEl = document.getElementById('pageTitle');
    if (pageTitleEl) pageTitleEl.textContent = 'Mission - ' + mission.poste;

    const html = `
        <button class="btn-back" onclick="renderMissions(); document.getElementById('pageTitle').textContent='Missions';">
            <i class="fas fa-arrow-left"></i>
            Retour \u00e0 la liste des missions
        </button>

        <!-- En-tete mission -->
        <div class="detail-profile-card">
            <div class="detail-profile-header">
                <div class="detail-avatar large" style="background: linear-gradient(135deg, #0ea5e9, #38bdf8);">
                    <i class="fas fa-briefcase"></i>
                </div>
                <div class="detail-profile-info">
                    <h2 class="detail-profile-name">${mission.poste}</h2>
                    <p class="detail-profile-username">${mission.typeMission} | ${mission.modeTravail}</p>
                    <div class="detail-profile-badges">
                        <span class="badge-status ${statusClass}">${mission.statut}</span>
                    </div>
                </div>
            </div>
            <div class="detail-profile-stats">
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${formatMoney(mission.salaireFixe)}</span>
                    <span class="detail-stat-mini-label">Salaire</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${paiements.length}</span>
                    <span class="detail-stat-mini-label">Paiements</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${formatMoney(totalPaye)}</span>
                    <span class="detail-stat-mini-label">Total pay\u00e9</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${mission.compteurRemplacements}</span>
                    <span class="detail-stat-mini-label">Remplacements</span>
                </div>
            </div>
        </div>

        <!-- Informations detaillees -->
        <div class="detail-grid">
            <!-- Client -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-user"></i>
                    <h3>Client</h3>
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">Nom</span>
                        <span class="detail-value">${mission.clientNom}</span>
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
                    <div class="detail-row">
                        <span class="detail-label">Type</span>
                        <span class="detail-value"><span class="badge-type ${client.typeCompte === 'Commerce' ? 'commerce' : 'particulier'}">${client.typeCompte}</span></span>
                    </div>
                    ` : ''}
                </div>
            </div>

            <!-- Personnel -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-user-tie"></i>
                    <h3>Personnel</h3>
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">Nom</span>
                        <span class="detail-value">${mission.personnelNom}</span>
                    </div>
                    ${personnel ? `
                    <div class="detail-row">
                        <span class="detail-label">WhatsApp</span>
                        <span class="detail-value">${personnel.whatsapp}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Zone</span>
                        <span class="detail-value">${personnel.zone}, ${personnel.ville}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Statut</span>
                        <span class="detail-value"><span class="badge-status ${personnel.statut === 'Approuv\u00e9' ? 'success' : 'warning'}">${personnel.statut}</span></span>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>

        <!-- Commissions & Paiements -->
        <div class="detail-grid">
            <!-- Commissions -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-coins"></i>
                    <h3>Commissions</h3>
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">Mise en relation</span>
                        <span class="detail-value">${formatMoney(mission.commissionMiseRelation)}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Frais transport</span>
                        <span class="detail-value">${formatMoney(mission.fraisTransport)}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Fonctionnement</span>
                        <span class="detail-value">${formatMoney(mission.commissionFonctionnement)}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Date de d\u00e9but</span>
                        <span class="detail-value">${formatDate(mission.dateDebut)}</span>
                    </div>
                </div>
            </div>

            <!-- Paiements -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-money-check-alt"></i>
                    <h3>Paiements (${paiements.length})</h3>
                </div>
                <div class="detail-card-body">
                    ${paiements.length === 0
                        ? '<p class="detail-empty-text">Aucun paiement pour cette mission</p>'
                        : paiements.map(p => {
                            const pStatusClass = p.statut === 'Pay\u00e9' ? 'success' : 'warning';
                            return `
                                <div class="detail-list-item">
                                    <div class="detail-list-icon ${pStatusClass}">
                                        <i class="fas fa-money-bill-wave"></i>
                                    </div>
                                    <div class="detail-list-content">
                                        <p class="detail-list-title">${p.type}</p>
                                        <p class="detail-list-sub">${formatMoney(p.montant)}${p.datePaiement ? ' - ' + formatDate(p.datePaiement) : ''}</p>
                                    </div>
                                    <span class="badge-status ${pStatusClass}">${p.statut}</span>
                                </div>
                            `;
                        }).join('')
                    }
                </div>
            </div>
        </div>

        <!-- Litiges -->
        ${litiges.length > 0 ? `
        <div class="detail-card" style="margin-top: 0;">
            <div class="detail-card-header">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Litiges (${litiges.length})</h3>
            </div>
            <div class="detail-card-body">
                ${litiges.map(l => {
                    const lStatusClass = l.statut === 'Ouvert' ? 'danger' : 'success';
                    return `
                        <div class="detail-list-item">
                            <div class="detail-list-icon danger">
                                <i class="fas fa-exclamation-triangle"></i>
                            </div>
                            <div class="detail-list-content">
                                <p class="detail-list-title">${l.motif}</p>
                                <p class="detail-list-sub">${l.description}</p>
                                <p class="detail-list-sub">${formatDate(l.dateOuverture)}</p>
                            </div>
                            <span class="badge-status ${lStatusClass}">${l.statut}</span>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
        ` : ''}
    `;

    container.innerHTML = html;
}
