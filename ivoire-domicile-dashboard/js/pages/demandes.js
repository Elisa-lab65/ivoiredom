// Page Demandes

// Etat des filtres demandes
let demandeFilters = {
    search: '',
    poste: '',
    statut: '',
    quartier: ''
};

function renderDemandes() {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};
    const allDemandes = db.demandes ? Object.values(db.demandes) : [];

    // Extraire les valeurs uniques pour les filtres
    const postes = [...new Set(allDemandes.map(d => d.poste))].sort();
    const quartiers = [...new Set(allDemandes.map(d => d.quartier))].sort();

    // Appliquer les filtres
    const demandes = allDemandes.filter(d => {
        const matchSearch = !demandeFilters.search ||
            d.clientNom.toLowerCase().includes(demandeFilters.search.toLowerCase()) ||
            d.poste.toLowerCase().includes(demandeFilters.search.toLowerCase()) ||
            d.id.toLowerCase().includes(demandeFilters.search.toLowerCase());
        const matchPoste = !demandeFilters.poste || d.poste === demandeFilters.poste;
        const matchStatut = !demandeFilters.statut || d.statut === demandeFilters.statut;
        const matchQuartier = !demandeFilters.quartier || d.quartier === demandeFilters.quartier;
        return matchSearch && matchPoste && matchStatut && matchQuartier;
    });

    const hasActiveFilters = demandeFilters.search || demandeFilters.poste || demandeFilters.statut || demandeFilters.quartier;

    const statusMap = {
        'Nouvelle': 'info',
        'En cours': 'warning',
        'Confirmée': 'success'
    };

    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>
        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Demandes de Service</h2>
                <div class="table-actions">
                    <span class="table-count">${hasActiveFilters ? demandes.length + ' / ' + allDemandes.length : allDemandes.length} demande(s)</span>
                </div>
            </div>

            <!-- Barre de filtres -->
            <div class="filters-bar">
                <div class="filter-search">
                    <i class="fas fa-search"></i>
                    <input type="text" id="demandeSearch" class="filter-input" placeholder="Rechercher par client, poste ou ID..." value="${demandeFilters.search}">
                </div>
                <div class="filter-group">
                    <select id="filterPosteDem" class="filter-select">
                        <option value="">Tous les postes</option>
                        ${postes.map(p => `<option value="${p}" ${demandeFilters.poste === p ? 'selected' : ''}>${p}</option>`).join('')}
                    </select>
                    <select id="filterStatutDem" class="filter-select">
                        <option value="">Tous les statuts</option>
                        <option value="Nouvelle" ${demandeFilters.statut === 'Nouvelle' ? 'selected' : ''}>Nouvelle</option>
                        <option value="En cours" ${demandeFilters.statut === 'En cours' ? 'selected' : ''}>En cours</option>
                        <option value="Confirmée" ${demandeFilters.statut === 'Confirmée' ? 'selected' : ''}>Confirmée</option>
                    </select>
                    <select id="filterQuartierDem" class="filter-select">
                        <option value="">Tous les quartiers</option>
                        ${quartiers.map(q => `<option value="${q}" ${demandeFilters.quartier === q ? 'selected' : ''}>${q}</option>`).join('')}
                    </select>
                    ${hasActiveFilters ? `
                        <button class="btn-filter-reset" id="resetFiltersDem" title="Réinitialiser les filtres">
                            <i class="fas fa-times"></i>
                            Réinitialiser
                        </button>
                    ` : ''}
                </div>
            </div>

            <div class="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>Client</th>
                            <th>Poste</th>
                            <th>Quartier</th>
                            <th>Budget Max</th>
                            <th>Date</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${demandes.length === 0
                            ? '<tr><td colspan="7" class="text-center">Aucune demande trouvée</td></tr>'
                            : demandes.map(d => {
                                const statusClass = statusMap[d.statut] || 'warning';
                                return `
                                    <tr class="clickable-row" onclick="viewDemandeDetail('${d.id}')">
                                        <td>
                                            <div class="user-cell">
                                                <div class="user-avatar">
                                                    ${d.clientNom.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div class="user-name">${d.clientNom}</div>
                                                    <div class="user-sub">${d.id}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>${d.poste}</td>
                                        <td>${d.quartier}</td>
                                        <td>${formatMoney(d.budgetMaximum)}</td>
                                        <td>${formatDate(d.dateCreation)}</td>
                                        <td><span class="badge-status ${statusClass}">${d.statut}</span></td>
                                        <td>
                                            <button class="btn-action" onclick="event.stopPropagation(); viewDemandeDetail('${d.id}')">
                                                <i class="fas fa-eye"></i>
                                            </button>
                                        </td>
                                    </tr>
                                `;
                            }).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;

    container.innerHTML = html;
    setupDemandeFilters();
}

function setupDemandeFilters() {
    const searchInput = document.getElementById('demandeSearch');
    const filterPoste = document.getElementById('filterPosteDem');
    const filterStatut = document.getElementById('filterStatutDem');
    const filterQuartier = document.getElementById('filterQuartierDem');
    const resetBtn = document.getElementById('resetFiltersDem');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            demandeFilters.search = e.target.value;
            renderDemandes();
            const newInput = document.getElementById('demandeSearch');
            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(newInput.value.length, newInput.value.length);
            }
        });
    }

    if (filterPoste) {
        filterPoste.addEventListener('change', (e) => {
            demandeFilters.poste = e.target.value;
            renderDemandes();
        });
    }

    if (filterStatut) {
        filterStatut.addEventListener('change', (e) => {
            demandeFilters.statut = e.target.value;
            renderDemandes();
        });
    }

    if (filterQuartier) {
        filterQuartier.addEventListener('change', (e) => {
            demandeFilters.quartier = e.target.value;
            renderDemandes();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            demandeFilters = { search: '', poste: '', statut: '', quartier: '' };
            renderDemandes();
        });
    }
}

// ========== PAGE DETAIL DEMANDE ==========

function viewDemandeDetail(demandeId) {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};

    const demande = db.demandes ? db.demandes[demandeId] : null;
    if (!demande) {
        container.innerHTML = `
            <button class="btn-back" onclick="renderDemandes()">
                <i class="fas fa-arrow-left"></i>
                Retour à la liste
            </button>
            <div class="detail-empty">
                <i class="fas fa-file-excel"></i>
                <h3>Demande introuvable</h3>
                <p>Cette demande n'existe pas ou a été supprimée.</p>
            </div>
        `;
        return;
    }

    // Récupérer le client lié
    const client = db.clients ? db.clients[demande.clientId] : null;

    // Récupérer le personnel proposé / confirmé
    const personnelProposeId = demande.personnelPropose || demande.personnelConfirme || null;
    const personnelPropose = personnelProposeId && db.personnel ? db.personnel[personnelProposeId] : null;

    // Mission liée
    const mission = db.missions ? Object.values(db.missions).find(m => m.demandeId === demandeId) : null;

    const statusMap = {
        'Nouvelle': 'info',
        'En cours': 'warning',
        'Confirmée': 'success'
    };
    const statusClass = statusMap[demande.statut] || 'warning';

    // Mettre à jour le titre
    const pageTitleEl = document.getElementById('pageTitle');
    if (pageTitleEl) pageTitleEl.textContent = 'Demande - ' + demande.id;

    const html = `
        <button class="btn-back" onclick="renderDemandes(); document.getElementById('pageTitle').textContent='Demandes';">
            <i class="fas fa-arrow-left"></i>
            Retour à la liste des demandes
        </button>

        <!-- En-tête demande -->
        <div class="detail-profile-card">
            <div class="detail-profile-header">
                <div class="detail-avatar" style="background-color: var(--primary-color);">
                    <i class="fas fa-file-alt"></i>
                </div>
                <div class="detail-profile-info">
                    <h2 class="detail-profile-name">${demande.poste}</h2>
                    <p class="detail-profile-username">Demande ${demande.id}</p>
                    <div class="detail-profile-badges">
                        <span class="badge-status ${statusClass}">${demande.statut}</span>
                        <span class="badge-type particulier">${demande.modeTravail}</span>
                    </div>
                </div>
            </div>
            <div class="detail-profile-stats">
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${formatMoney(demande.budgetMaximum)}</span>
                    <span class="detail-stat-mini-label">Budget Max</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${demande.quartier}</span>
                    <span class="detail-stat-mini-label">Quartier</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${formatDate(demande.dateCreation)}</span>
                    <span class="detail-stat-mini-label">Date création</span>
                </div>
            </div>
        </div>

        <!-- Informations de la demande + Client -->
        <div class="detail-grid">
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-file-alt"></i>
                    Détails de la Demande
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">Poste recherché</span>
                        <span class="detail-value">${demande.poste}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Ville</span>
                        <span class="detail-value">${demande.ville}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Quartier</span>
                        <span class="detail-value">${demande.quartier}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Mode de travail</span>
                        <span class="detail-value">${demande.modeTravail}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Budget maximum</span>
                        <span class="detail-value">${formatMoney(demande.budgetMaximum)}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Date de création</span>
                        <span class="detail-value">${formatDate(demande.dateCreation)}</span>
                    </div>
                    ${demande.dateConfirmation ? `
                    <div class="detail-row">
                        <span class="detail-label">Date de confirmation</span>
                        <span class="detail-value">${formatDate(demande.dateConfirmation)}</span>
                    </div>
                    ` : ''}
                    <div class="detail-row">
                        <span class="detail-label">Description</span>
                        <span class="detail-value">${demande.description}</span>
                    </div>
                </div>
            </div>

            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-user"></i>
                    Client
                </div>
                <div class="detail-card-body">
                    ${client ? `
                    <div class="detail-row">
                        <span class="detail-label">Nom</span>
                        <span class="detail-value">${client.nomComplet}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Type de compte</span>
                        <span class="detail-value">${client.typeCompte}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">WhatsApp</span>
                        <span class="detail-value">${client.whatsapp}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Quartier</span>
                        <span class="detail-value">${client.quartier}, ${client.commune}</span>
                    </div>
                    <div style="margin-top: 0.75rem; display: flex; align-items: center; gap: 0.5rem;">
                        <a href="https://wa.me/${client.whatsapp.replace(/[^0-9]/g, '')}" target="_blank" class="btn-whatsapp" title="Contacter sur WhatsApp">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                        <button class="btn-action" onclick="viewClientDetail('${client.id}')" title="Voir le profil client">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                    ` : `
                    <p style="color: var(--text-secondary); text-align: center; padding: 1rem 0;">Client introuvable</p>
                    `}
                </div>
            </div>
        </div>

        <!-- Personnel proposé / confirmé -->
        ${personnelPropose ? `
        <div class="detail-card" style="margin-top: 1rem;">
            <div class="detail-card-header">
                <i class="fas fa-user-check"></i>
                Personnel ${demande.personnelConfirme ? 'Confirmé' : 'Proposé'}
            </div>
            <div class="detail-card-body">
                <div class="detail-list-item">
                    <div class="detail-list-icon success">
                        <img src="${personnelPropose.photoProfil}" alt="${personnelPropose.prenom} ${personnelPropose.nom}" class="user-avatar-img" style="width: 36px; height: 36px;">
                    </div>
                    <div class="detail-list-content">
                        <div class="detail-list-title">${personnelPropose.prenom} ${personnelPropose.nom}</div>
                        <div class="detail-list-sub">${personnelPropose.poste} · ${personnelPropose.zone} · ${formatMoney(personnelPropose.salaireFixe)}/mois</div>
                    </div>
                    <button class="btn-action" onclick="viewPersonnelDetail('${personnelPropose.id}')" title="Voir le profil">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
        </div>
        ` : ''}

        <!-- Mission liée -->
        ${mission ? `
        <div class="detail-card" style="margin-top: 1rem;">
            <div class="detail-card-header">
                <i class="fas fa-tasks"></i>
                Mission Liée
            </div>
            <div class="detail-card-body">
                <div class="detail-row">
                    <span class="detail-label">ID Mission</span>
                    <span class="detail-value">${mission.id}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Statut</span>
                    <span class="detail-value"><span class="badge-status ${mission.statut === 'Active' ? 'success' : 'warning'}">${mission.statut}</span></span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Salaire fixe</span>
                    <span class="detail-value">${formatMoney(mission.salaireFixe)}/mois</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Date de début</span>
                    <span class="detail-value">${formatDate(mission.dateDebut)}</span>
                </div>
            </div>
        </div>
        ` : ''}
    `;

    container.innerHTML = html;
}
