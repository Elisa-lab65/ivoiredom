// Page Clients

// Etat des filtres clients
let clientFilters = {
    search: '',
    type: '',
    statut: '',
    quartier: ''
};

function renderClients() {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};
    const allClients = db.clients ? Object.values(db.clients) : [];

    // Extraire les quartiers uniques pour le filtre
    const quartiers = [...new Set(allClients.map(c => c.quartier))].sort();

    // Appliquer les filtres
    const clients = allClients.filter(client => {
        const matchSearch = !clientFilters.search ||
            client.nomComplet.toLowerCase().includes(clientFilters.search.toLowerCase()) ||
            client.nomUtilisateur.toLowerCase().includes(clientFilters.search.toLowerCase()) ||
            client.whatsapp.includes(clientFilters.search);
        const matchType = !clientFilters.type || client.typeCompte === clientFilters.type;
        const matchStatut = !clientFilters.statut || client.statut === clientFilters.statut;
        const matchQuartier = !clientFilters.quartier || client.quartier === clientFilters.quartier;
        return matchSearch && matchType && matchStatut && matchQuartier;
    });

    const hasActiveFilters = clientFilters.search || clientFilters.type || clientFilters.statut || clientFilters.quartier;

    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>
        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Liste des Clients</h2>
                <div class="table-actions">
                    <span class="table-count">${hasActiveFilters ? clients.length + ' / ' + allClients.length : allClients.length} client(s)</span>
                </div>
            </div>

            <!-- Barre de filtres -->
            <div class="filters-bar">
                <div class="filter-search">
                    <i class="fas fa-search"></i>
                    <input type="text" id="clientSearch" class="filter-input" placeholder="Rechercher par nom, username ou WhatsApp..." value="${clientFilters.search}">
                </div>
                <div class="filter-group">
                    <select id="filterType" class="filter-select">
                        <option value="">Tous les types</option>
                        <option value="Particulier" ${clientFilters.type === 'Particulier' ? 'selected' : ''}>Particulier</option>
                        <option value="Commerce" ${clientFilters.type === 'Commerce' ? 'selected' : ''}>Commerce</option>
                    </select>
                    <select id="filterStatut" class="filter-select">
                        <option value="">Tous les statuts</option>
                        <option value="actif" ${clientFilters.statut === 'actif' ? 'selected' : ''}>Actif</option>
                        <option value="inactif" ${clientFilters.statut === 'inactif' ? 'selected' : ''}>Inactif</option>
                    </select>
                    <select id="filterQuartier" class="filter-select">
                        <option value="">Tous les quartiers</option>
                        ${quartiers.map(q => `<option value="${q}" ${clientFilters.quartier === q ? 'selected' : ''}>${q}</option>`).join('')}
                    </select>
                    ${hasActiveFilters ? `
                        <button class="btn-filter-reset" id="resetFilters" title="R\u00e9initialiser les filtres">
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
                            <th>Client</th>
                            <th>WhatsApp</th>
                            <th>Localisation</th>
                            <th>Type</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${clients.length === 0
                            ? '<tr><td colspan="6" class="text-center">Aucun client trouv\u00e9</td></tr>'
                            : clients.map(client => {
                                const statusClass = client.statut === 'actif' ? 'success' : 'danger';
                                return `
                                    <tr class="clickable-row" onclick="viewClientDetail('${client.id}')">
                                        <td>
                                            <div class="user-cell">
                                                <div class="user-avatar">
                                                    ${client.nomComplet.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div class="user-name">${client.nomComplet}</div>
                                                    <div class="user-sub">@${client.nomUtilisateur}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>${client.whatsapp}</td>
                                        <td>${client.quartier}, ${client.ville}</td>
                                        <td><span class="badge-type ${client.typeCompte === 'Commerce' ? 'commerce' : 'particulier'}">${client.typeCompte}</span></td>
                                        <td><span class="badge-status ${statusClass}">${client.statut}</span></td>
                                        <td>
                                            <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); viewClientDetail('${client.id}')">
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
    setupClientFilters();
}

function setupClientFilters() {
    const searchInput = document.getElementById('clientSearch');
    const filterType = document.getElementById('filterType');
    const filterStatut = document.getElementById('filterStatut');
    const filterQuartier = document.getElementById('filterQuartier');
    const resetBtn = document.getElementById('resetFilters');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            clientFilters.search = e.target.value;
            renderClients();
            // Remettre le focus sur le champ recherche
            const newInput = document.getElementById('clientSearch');
            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(newInput.value.length, newInput.value.length);
            }
        });
    }

    if (filterType) {
        filterType.addEventListener('change', (e) => {
            clientFilters.type = e.target.value;
            renderClients();
        });
    }

    if (filterStatut) {
        filterStatut.addEventListener('change', (e) => {
            clientFilters.statut = e.target.value;
            renderClients();
        });
    }

    if (filterQuartier) {
        filterQuartier.addEventListener('change', (e) => {
            clientFilters.quartier = e.target.value;
            renderClients();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            clientFilters = { search: '', type: '', statut: '', quartier: '' };
            renderClients();
        });
    }
}

// ========== PAGE DETAIL CLIENT ==========

function viewClientDetail(clientId) {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};

    // Trouver le client
    const client = db.clients ? db.clients[clientId] : null;
    if (!client) {
        container.innerHTML = `
            <button class="btn-back" onclick="renderClients()">
                <i class="fas fa-arrow-left"></i>
                Retour \u00e0 la liste
            </button>
            <div class="detail-empty">
                <i class="fas fa-user-slash"></i>
                <h3>Client introuvable</h3>
                <p>Ce client n'existe pas ou a \u00e9t\u00e9 supprim\u00e9.</p>
            </div>
        `;
        return;
    }

    // Recuperer les demandes liees
    const demandes = db.demandes ? Object.values(db.demandes).filter(d => d.clientId === clientId) : [];

    // Recuperer les missions liees
    const missions = db.missions ? Object.values(db.missions).filter(m => m.clientId === clientId) : [];

    // Recuperer les paiements lies
    const paiements = db.paiements ? Object.values(db.paiements).filter(p => p.clientId === clientId) : [];

    // Recuperer les litiges lies
    const litiges = db.litiges ? Object.values(db.litiges).filter(l => l.clientId === clientId) : [];

    const statusClass = client.statut === 'actif' ? 'success' : 'danger';
    const totalPaiements = paiements.filter(p => p.statut === 'Pay\u00e9').reduce((sum, p) => sum + p.montant, 0);

    // Mettre a jour le titre
    const pageTitleEl = document.getElementById('pageTitle');
    if (pageTitleEl) pageTitleEl.textContent = 'Client - ' + client.nomComplet;

    const html = `
        <button class="btn-back" onclick="renderClients(); document.getElementById('pageTitle').textContent='Clients';">
            <i class="fas fa-arrow-left"></i>
            Retour \u00e0 la liste des clients
        </button>

        <!-- En-tete profil -->
        <div class="detail-profile-card">
            <div class="detail-profile-header">
                <div class="detail-avatar large">
                    ${client.nomComplet.charAt(0).toUpperCase()}
                </div>
                <div class="detail-profile-info">
                    <h2 class="detail-profile-name">${client.nomComplet}</h2>
                    <p class="detail-profile-username">@${client.nomUtilisateur}</p>
                    <div class="detail-profile-badges">
                        <span class="badge-status ${statusClass}">${client.statut}</span>
                        <span class="badge-type ${client.typeCompte === 'Commerce' ? 'commerce' : 'particulier'}">${client.typeCompte}</span>
                        <a href="https://wa.me/${client.whatsapp.replace(/[^0-9]/g, '')}" target="_blank" class="btn-whatsapp" title="Contacter sur WhatsApp">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="detail-profile-stats">
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${demandes.length}</span>
                    <span class="detail-stat-mini-label">Demandes</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${missions.length}</span>
                    <span class="detail-stat-mini-label">Missions</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${formatMoney(totalPaiements)}</span>
                    <span class="detail-stat-mini-label">Pay\u00e9</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${litiges.length}</span>
                    <span class="detail-stat-mini-label">Litiges</span>
                </div>
            </div>
        </div>

        <!-- Informations detaillees -->
        <div class="detail-grid">
            <!-- Infos personnelles -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-user"></i>
                    <h3>Informations Personnelles</h3>
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">Nom complet</span>
                        <span class="detail-value">${client.nomComplet}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Nom d'utilisateur</span>
                        <span class="detail-value">@${client.nomUtilisateur}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">WhatsApp</span>
                        <span class="detail-value">${client.whatsapp}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Type de compte</span>
                        <span class="detail-value"><span class="badge-type ${client.typeCompte === 'Commerce' ? 'commerce' : 'particulier'}">${client.typeCompte}</span></span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Ville</span>
                        <span class="detail-value">${client.ville}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Quartier</span>
                        <span class="detail-value">${client.quartier}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Date d'inscription</span>
                        <span class="detail-value">${formatDate(client.dateInscription)}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Statut</span>
                        <span class="detail-value"><span class="badge-status ${statusClass}">${client.statut}</span></span>
                    </div>
                </div>
            </div>

            <!-- Historique Demandes -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-clipboard-list"></i>
                    <h3>Demandes (${demandes.length})</h3>
                </div>
                <div class="detail-card-body">
                    ${demandes.length === 0
                        ? '<p class="detail-empty-text">Aucune demande pour ce client</p>'
                        : demandes.map(d => {
                            const dStatusClass = d.statut === 'Confirm\u00e9e' ? 'success' : d.statut === 'Nouvelle' ? 'warning' : 'info';
                            return `
                                <div class="detail-list-item">
                                    <div class="detail-list-icon warning">
                                        <i class="fas fa-clipboard-list"></i>
                                    </div>
                                    <div class="detail-list-content">
                                        <p class="detail-list-title">${d.poste}</p>
                                        <p class="detail-list-sub">${d.modeTravail} - Budget: ${formatMoney(d.budgetMaximum)}</p>
                                        <p class="detail-list-sub">${d.description}</p>
                                    </div>
                                    <span class="badge-status ${dStatusClass}">${d.statut}</span>
                                </div>
                            `;
                        }).join('')
                    }
                </div>
            </div>
        </div>

        <!-- Missions & Paiements -->
        <div class="detail-grid">
            <!-- Missions -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-briefcase"></i>
                    <h3>Missions (${missions.length})</h3>
                </div>
                <div class="detail-card-body">
                    ${missions.length === 0
                        ? '<p class="detail-empty-text">Aucune mission pour ce client</p>'
                        : missions.map(m => {
                            const mStatusClass = m.statut === 'Active' ? 'success' : m.statut === 'Termin\u00e9e' ? 'info' : 'warning';
                            return `
                                <div class="detail-list-item">
                                    <div class="detail-list-icon success">
                                        <i class="fas fa-briefcase"></i>
                                    </div>
                                    <div class="detail-list-content">
                                        <p class="detail-list-title">${m.personnelNom} - ${m.poste}</p>
                                        <p class="detail-list-sub">${m.typeMission} | ${m.modeTravail}</p>
                                        <p class="detail-list-sub">Salaire: ${formatMoney(m.salaireFixe)} | D\u00e9but: ${formatDate(m.dateDebut)}</p>
                                    </div>
                                    <span class="badge-status ${mStatusClass}">${m.statut}</span>
                                </div>
                            `;
                        }).join('')
                    }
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
                        ? '<p class="detail-empty-text">Aucun paiement pour ce client</p>'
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
                    const personnel = db.personnel ? db.personnel[l.personnelId] : null;
                    return `
                        <div class="detail-list-item">
                            <div class="detail-list-icon danger">
                                <i class="fas fa-exclamation-triangle"></i>
                            </div>
                            <div class="detail-list-content">
                                <p class="detail-list-title">${l.motif}</p>
                                <p class="detail-list-sub">${l.description}</p>
                                <p class="detail-list-sub">Personnel: ${personnel ? personnel.prenom + ' ' + personnel.nom : 'Inconnu'} | ${formatDate(l.dateOuverture)}</p>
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
