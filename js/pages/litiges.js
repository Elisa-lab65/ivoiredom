// Page Litiges

let litigeFilters = {
    search: '',
    statut: ''
};

function renderLitiges() {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};
    const allLitiges = db.litiges ? Object.values(db.litiges) : [];

    // Appliquer les filtres
    const litiges = allLitiges.filter(litige => {
        const client = db.clients ? db.clients[litige.clientId] : null;
        const personnel = db.personnel ? db.personnel[litige.personnelId] : null;
        const clientNom = client ? client.nomComplet : '';
        const personnelNom = personnel ? personnel.prenom + ' ' + personnel.nom : '';
        const matchSearch = !litigeFilters.search ||
            clientNom.toLowerCase().includes(litigeFilters.search.toLowerCase()) ||
            personnelNom.toLowerCase().includes(litigeFilters.search.toLowerCase()) ||
            litige.motif.toLowerCase().includes(litigeFilters.search.toLowerCase()) ||
            litige.description.toLowerCase().includes(litigeFilters.search.toLowerCase());
        const matchStatut = !litigeFilters.statut || litige.statut === litigeFilters.statut;
        return matchSearch && matchStatut;
    });

    const hasActiveFilters = litigeFilters.search || litigeFilters.statut;
    const totalOuverts = allLitiges.filter(l => l.statut === 'Ouvert').length;

    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>

        <!-- Stats litiges -->
        <div class="stats-grid" style="margin-bottom: 1.5rem;">
            <div class="stat-card">
                <div class="stat-header">
                    <div>
                        <div class="stat-title">Total Litiges</div>
                        <div class="stat-value">${allLitiges.length}</div>
                    </div>
                    <div class="stat-icon primary">
                        <i class="fas fa-exclamation-triangle"></i>
                    </div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div>
                        <div class="stat-title">Litiges Ouverts</div>
                        <div class="stat-value">${totalOuverts}</div>
                    </div>
                    <div class="stat-icon danger">
                        <i class="fas fa-folder-open"></i>
                    </div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div>
                        <div class="stat-title">Litiges R\u00e9solus</div>
                        <div class="stat-value">${allLitiges.filter(l => l.statut === 'R\u00e9solu').length}</div>
                    </div>
                    <div class="stat-icon success">
                        <i class="fas fa-check-circle"></i>
                    </div>
                </div>
            </div>
        </div>

        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Gestion des Litiges</h2>
                <div class="table-actions">
                    <span class="table-count">${hasActiveFilters ? litiges.length + ' / ' + allLitiges.length : allLitiges.length} litige(s)</span>
                </div>
            </div>

            <!-- Barre de filtres -->
            <div class="filters-bar">
                <div class="filter-search">
                    <i class="fas fa-search"></i>
                    <input type="text" id="litigeSearch" class="filter-input" placeholder="Rechercher par client, personnel, motif..." value="${litigeFilters.search}">
                </div>
                <div class="filter-group">
                    <select id="filterLitigeStatut" class="filter-select">
                        <option value="">Tous les statuts</option>
                        <option value="Ouvert" ${litigeFilters.statut === 'Ouvert' ? 'selected' : ''}>Ouvert</option>
                        <option value="R\u00e9solu" ${litigeFilters.statut === 'R\u00e9solu' ? 'selected' : ''}>R\u00e9solu</option>
                        <option value="Ferm\u00e9" ${litigeFilters.statut === 'Ferm\u00e9' ? 'selected' : ''}>Ferm\u00e9</option>
                    </select>
                    ${hasActiveFilters ? `
                        <button class="btn-filter-reset" id="resetLitigeFilters" title="R\u00e9initialiser les filtres">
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
                            <th>Motif</th>
                            <th>Client</th>
                            <th>Personnel</th>
                            <th>Mission</th>
                            <th>Date d'ouverture</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${litiges.length === 0
                            ? '<tr><td colspan="7" class="text-center">Aucun litige trouv\u00e9</td></tr>'
                            : litiges.map(litige => {
                                const client = db.clients ? db.clients[litige.clientId] : null;
                                const personnel = db.personnel ? db.personnel[litige.personnelId] : null;
                                const mission = db.missions ? db.missions[litige.missionId] : null;
                                const statusClass = litige.statut === 'Ouvert' ? 'danger' : litige.statut === 'R\u00e9solu' ? 'success' : 'info';
                                const clientNom = client ? client.nomComplet : 'Inconnu';
                                const personnelNom = personnel ? personnel.prenom + ' ' + personnel.nom : 'Inconnu';
                                return `
                                    <tr class="clickable-row" onclick="viewLitigeDetail('${litige.id}')">
                                        <td>
                                            <div class="user-cell">
                                                <div class="user-avatar" style="background: linear-gradient(135deg, #ef4444, #f87171);">
                                                    <i class="fas fa-exclamation-triangle" style="font-size: 0.8rem;"></i>
                                                </div>
                                                <div>
                                                    <div class="user-name">${litige.motif}</div>
                                                    <div class="user-sub">${litige.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>${clientNom}</td>
                                        <td>${personnelNom}</td>
                                        <td>${mission ? mission.poste : litige.missionId}</td>
                                        <td>${formatDate(litige.dateOuverture)}</td>
                                        <td><span class="badge-status ${statusClass}">${litige.statut}</span></td>
                                        <td>
                                            <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); viewLitigeDetail('${litige.id}')">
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
    setupLitigeFilters();
}

function setupLitigeFilters() {
    const searchInput = document.getElementById('litigeSearch');
    const filterStatut = document.getElementById('filterLitigeStatut');
    const resetBtn = document.getElementById('resetLitigeFilters');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            litigeFilters.search = e.target.value;
            renderLitiges();
            const newInput = document.getElementById('litigeSearch');
            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(newInput.value.length, newInput.value.length);
            }
        });
    }

    if (filterStatut) {
        filterStatut.addEventListener('change', (e) => {
            litigeFilters.statut = e.target.value;
            renderLitiges();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            litigeFilters = { search: '', statut: '' };
            renderLitiges();
        });
    }
}

// ========== PAGE DETAIL LITIGE ==========

function viewLitigeDetail(litigeId) {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};

    const litige = db.litiges ? db.litiges[litigeId] : null;
    if (!litige) {
        container.innerHTML = `
            <button class="btn-back" onclick="renderLitiges()">
                <i class="fas fa-arrow-left"></i>
                Retour \u00e0 la liste
            </button>
            <div class="detail-empty">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Litige introuvable</h3>
                <p>Ce litige n'existe pas ou a \u00e9t\u00e9 supprim\u00e9.</p>
            </div>
        `;
        return;
    }

    const client = db.clients ? db.clients[litige.clientId] : null;
    const personnel = db.personnel ? db.personnel[litige.personnelId] : null;
    const mission = db.missions ? db.missions[litige.missionId] : null;

    const statusClass = litige.statut === 'Ouvert' ? 'danger' : litige.statut === 'R\u00e9solu' ? 'success' : 'info';
    const clientNom = client ? client.nomComplet : 'Inconnu';
    const personnelNom = personnel ? personnel.prenom + ' ' + personnel.nom : 'Inconnu';

    // Mettre a jour le titre
    const pageTitleEl = document.getElementById('pageTitle');
    if (pageTitleEl) pageTitleEl.textContent = 'Litige - ' + litige.motif;

    const html = `
        <button class="btn-back" onclick="renderLitiges(); document.getElementById('pageTitle').textContent='Litiges';">
            <i class="fas fa-arrow-left"></i>
            Retour \u00e0 la liste des litiges
        </button>

        <!-- En-tete litige -->
        <div class="detail-profile-card">
            <div class="detail-profile-header">
                <div class="detail-avatar large" style="background: linear-gradient(135deg, #ef4444, #f87171);">
                    <i class="fas fa-exclamation-triangle"></i>
                </div>
                <div class="detail-profile-info">
                    <h2 class="detail-profile-name">${litige.motif}</h2>
                    <p class="detail-profile-username">${litige.id} - Ouvert le ${formatDate(litige.dateOuverture)}</p>
                    <div class="detail-profile-badges">
                        <span class="badge-status ${statusClass}">${litige.statut}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Description -->
        <div class="detail-card" style="margin-bottom: 1.5rem;">
            <div class="detail-card-header">
                <i class="fas fa-align-left"></i>
                <h3>Description du Litige</h3>
            </div>
            <div class="detail-card-body">
                <div style="padding: 1rem; background: var(--bg-secondary); border-radius: 8px; border-left: 4px solid var(--danger-color);">
                    <p style="font-size: 1rem; line-height: 1.6;">${litige.description}</p>
                </div>
            </div>
        </div>

        <!-- Parties concern\u00e9es -->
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
                        <span class="detail-value">${clientNom}</span>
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
                        <span class="detail-value">${personnelNom}</span>
                    </div>
                    ${personnel ? `
                    <div class="detail-row">
                        <span class="detail-label">WhatsApp</span>
                        <span class="detail-value">${personnel.whatsapp}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Poste</span>
                        <span class="detail-value">${personnel.poste}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Zone</span>
                        <span class="detail-value">${personnel.zone}, ${personnel.ville}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Statut</span>
                        <span class="detail-value"><span class="badge-status ${personnel.statut === 'Approuv\u00e9' ? 'success' : personnel.statut === 'Suspendu' ? 'danger' : 'warning'}">${personnel.statut}</span></span>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>

        <!-- Mission li\u00e9e -->
        ${mission ? `
        <div class="detail-card" style="margin-top: 0;">
            <div class="detail-card-header">
                <i class="fas fa-briefcase"></i>
                <h3>Mission Concern\u00e9e</h3>
            </div>
            <div class="detail-card-body">
                <div class="detail-row">
                    <span class="detail-label">Poste</span>
                    <span class="detail-value">${mission.poste}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Type</span>
                    <span class="detail-value">${mission.typeMission}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Mode de travail</span>
                    <span class="detail-value">${mission.modeTravail}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Salaire</span>
                    <span class="detail-value">${formatMoney(mission.salaireFixe)}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">D\u00e9but</span>
                    <span class="detail-value">${formatDate(mission.dateDebut)}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Statut mission</span>
                    <span class="detail-value"><span class="badge-status ${mission.statut === 'Active' ? 'success' : 'info'}">${mission.statut}</span></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Remplacements</span>
                    <span class="detail-value">${mission.compteurRemplacements}</span>
                </div>
            </div>
        </div>
        ` : ''}
    `;

    container.innerHTML = html;
}
