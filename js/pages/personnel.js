// Page Personnel

// Etat des filtres personnel
let personnelFilters = {
    search: '',
    poste: '',
    statut: '',
    zone: ''
};

function renderPersonnel() {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};
    const allPersonnel = db.personnel ? Object.values(db.personnel) : [];

    // Extraire les valeurs uniques pour les filtres
    const postes = [...new Set(allPersonnel.map(p => p.poste))].sort();
    const zones = [...new Set(allPersonnel.map(p => p.zone))].sort();

    // Appliquer les filtres
    const personnel = allPersonnel.filter(p => {
        const nomComplet = p.prenom + ' ' + p.nom;
        const matchSearch = !personnelFilters.search ||
            nomComplet.toLowerCase().includes(personnelFilters.search.toLowerCase()) ||
            p.nomUtilisateur.toLowerCase().includes(personnelFilters.search.toLowerCase()) ||
            p.whatsapp.includes(personnelFilters.search);
        const matchPoste = !personnelFilters.poste || p.poste === personnelFilters.poste;
        const matchStatut = !personnelFilters.statut || p.statut === personnelFilters.statut;
        const matchZone = !personnelFilters.zone || p.zone === personnelFilters.zone;
        return matchSearch && matchPoste && matchStatut && matchZone;
    });

    const hasActiveFilters = personnelFilters.search || personnelFilters.poste || personnelFilters.statut || personnelFilters.zone;

    const statusMap = {
        'Approuvé': 'success',
        'En attente': 'warning',
        'Suspendu': 'danger'
    };

    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>
        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Liste du Personnel</h2>
                <div class="table-actions">
                    <span class="table-count">${hasActiveFilters ? personnel.length + ' / ' + allPersonnel.length : allPersonnel.length} personnel(s)</span>
                </div>
            </div>

            <!-- Barre de filtres -->
            <div class="filters-bar">
                <div class="filter-search">
                    <i class="fas fa-search"></i>
                    <input type="text" id="personnelSearch" class="filter-input" placeholder="Rechercher par nom, username ou WhatsApp..." value="${personnelFilters.search}">
                </div>
                <div class="filter-group">
                    <select id="filterPoste" class="filter-select">
                        <option value="">Tous les postes</option>
                        ${postes.map(p => `<option value="${p}" ${personnelFilters.poste === p ? 'selected' : ''}>${p}</option>`).join('')}
                    </select>
                    <select id="filterStatutP" class="filter-select">
                        <option value="">Tous les statuts</option>
                        <option value="Approuvé" ${personnelFilters.statut === 'Approuvé' ? 'selected' : ''}>Approuvé</option>
                        <option value="En attente" ${personnelFilters.statut === 'En attente' ? 'selected' : ''}>En attente</option>
                        <option value="Suspendu" ${personnelFilters.statut === 'Suspendu' ? 'selected' : ''}>Suspendu</option>
                    </select>
                    <select id="filterZone" class="filter-select">
                        <option value="">Toutes les zones</option>
                        ${zones.map(z => `<option value="${z}" ${personnelFilters.zone === z ? 'selected' : ''}>${z}</option>`).join('')}
                    </select>
                    ${hasActiveFilters ? `
                        <button class="btn-filter-reset" id="resetFiltersP" title="Réinitialiser les filtres">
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
                            <th>Personnel</th>
                            <th>Poste</th>
                            <th>Zone</th>
                            <th>WhatsApp</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${personnel.length === 0
                            ? '<tr><td colspan="6" class="text-center">Aucun personnel trouvé</td></tr>'
                            : personnel.map(p => {
                                const statusClass = statusMap[p.statut] || 'warning';
                                const nomComplet = p.prenom + ' ' + p.nom;
                                return `
                                    <tr class="clickable-row" onclick="viewPersonnelDetail('${p.id}')">
                                        <td>
                                            <div class="user-cell">
                                                <img src="${p.photoProfil}" alt="${nomComplet}" class="user-avatar-img">
                                                <div>
                                                    <div class="user-name">${nomComplet}</div>
                                                    <div class="user-sub">@${p.nomUtilisateur}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>${p.poste}</td>
                                        <td>${p.zone}</td>
                                        <td>${p.whatsapp}</td>
                                        <td><span class="badge-status ${statusClass}">${p.statut}</span></td>
                                        <td>
                                            <button class="btn-action" onclick="event.stopPropagation(); viewPersonnelDetail('${p.id}')">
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
    setupPersonnelFilters();
}

function setupPersonnelFilters() {
    const searchInput = document.getElementById('personnelSearch');
    const filterPoste = document.getElementById('filterPoste');
    const filterStatut = document.getElementById('filterStatutP');
    const filterZone = document.getElementById('filterZone');
    const resetBtn = document.getElementById('resetFiltersP');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            personnelFilters.search = e.target.value;
            renderPersonnel();
            const newInput = document.getElementById('personnelSearch');
            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(newInput.value.length, newInput.value.length);
            }
        });
    }

    if (filterPoste) {
        filterPoste.addEventListener('change', (e) => {
            personnelFilters.poste = e.target.value;
            renderPersonnel();
        });
    }

    if (filterStatut) {
        filterStatut.addEventListener('change', (e) => {
            personnelFilters.statut = e.target.value;
            renderPersonnel();
        });
    }

    if (filterZone) {
        filterZone.addEventListener('change', (e) => {
            personnelFilters.zone = e.target.value;
            renderPersonnel();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            personnelFilters = { search: '', poste: '', statut: '', zone: '' };
            renderPersonnel();
        });
    }
}

// ========== PAGE DETAIL PERSONNEL ==========

function viewPersonnelDetail(personnelId) {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};

    const person = db.personnel ? db.personnel[personnelId] : null;
    if (!person) {
        container.innerHTML = `
            <button class="btn-back" onclick="renderPersonnel()">
                <i class="fas fa-arrow-left"></i>
                Retour à la liste
            </button>
            <div class="detail-empty">
                <i class="fas fa-user-slash"></i>
                <h3>Personnel introuvable</h3>
                <p>Ce personnel n'existe pas ou a été supprimé.</p>
            </div>
        `;
        return;
    }

    const nomComplet = person.prenom + ' ' + person.nom;

    // Missions liées
    const missions = db.missions ? Object.values(db.missions).filter(m => m.personnelId === personnelId) : [];

    const statusMap = {
        'Approuvé': 'success',
        'En attente': 'warning',
        'Suspendu': 'danger',
        'Refusé': 'danger'
    };
    const statusClass = statusMap[person.statut] || 'warning';

    // Formater la date d'action si elle existe
    let dateActionFormatted = '';
    if (person.dateAction) {
        const d = new Date(person.dateAction);
        dateActionFormatted = d.toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' }) + ' à ' + d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    }

    // Mettre à jour le titre
    const pageTitleEl = document.getElementById('pageTitle');
    if (pageTitleEl) pageTitleEl.textContent = 'Personnel - ' + nomComplet;

    const html = `
        <button class="btn-back" onclick="renderPersonnel(); document.getElementById('pageTitle').textContent='Personnel';">
            <i class="fas fa-arrow-left"></i>
            Retour à la liste du personnel
        </button>

        <!-- En-tête profil -->
        <div class="detail-profile-card">
            <div class="detail-profile-header">
                <img src="${person.photoProfil}" alt="${nomComplet}" class="detail-avatar-img">
                <div class="detail-profile-info">
                    <h2 class="detail-profile-name">${nomComplet}</h2>
                    <p class="detail-profile-username">@${person.nomUtilisateur}</p>
                    <div class="detail-profile-badges">
                        <span class="badge-status ${statusClass}">${person.statut}</span>
                        <span class="badge-type particulier">${person.poste}</span>
                        <a href="https://wa.me/${person.whatsapp.replace(/[^0-9]/g, '')}" target="_blank" class="btn-whatsapp" title="Contacter sur WhatsApp">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                    </div>
                </div>
            </div>
            <div class="detail-profile-stats">
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${person.nombreMissions}</span>
                    <span class="detail-stat-mini-label">Missions</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${formatMoney(person.salaireFixe)}</span>
                    <span class="detail-stat-mini-label">Salaire fixe</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${person.disponibilite === 'Disponible immédiatement' ? 'Oui' : 'Non'}</span>
                    <span class="detail-stat-mini-label">Disponible</span>
                </div>
                <div class="detail-stat-mini">
                    <span class="detail-stat-mini-value">${missions.length}</span>
                    <span class="detail-stat-mini-label">Missions actives</span>
                </div>
            </div>
        </div>

        <!-- Informations personnelles -->
        <div class="detail-grid">
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-user"></i>
                    Informations Personnelles
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">Nom complet</span>
                        <span class="detail-value">${nomComplet}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Sexe</span>
                        <span class="detail-value">${person.sexe === 'F' ? 'Féminin' : 'Masculin'}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Date de naissance</span>
                        <span class="detail-value">${person.dateNaissance}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">WhatsApp</span>
                        <span class="detail-value">${person.whatsapp}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Ville</span>
                        <span class="detail-value">${person.ville}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Zone</span>
                        <span class="detail-value">${person.zone}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Inscription</span>
                        <span class="detail-value">${formatDate(person.dateInscription)}</span>
                    </div>
                </div>
            </div>

            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-briefcase"></i>
                    Informations Professionnelles
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">Poste</span>
                        <span class="detail-value">${person.poste}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Salaire fixe</span>
                        <span class="detail-value">${formatMoney(person.salaireFixe)}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Type de mission</span>
                        <span class="detail-value">${person.typeMission.join(', ')}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Mode de travail</span>
                        <span class="detail-value">${person.modeTravail.join(', ')}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Disponibilité</span>
                        <span class="detail-value">${person.disponibilite}</span>
                    </div>
                    ${person.raisonSuspension ? `
                    <div class="detail-row">
                        <span class="detail-label">${person.statut === 'Suspendu' ? 'Raison suspension' : 'Raison du refus'}</span>
                        <span class="detail-value" style="color: var(--danger-color);">${person.raisonSuspension}</span>
                    </div>
                    ` : ''}
                    ${dateActionFormatted ? `
                    <div class="detail-row">
                        <span class="detail-label">${person.statut === 'Suspendu' ? 'Date de suspension' : 'Date du refus'}</span>
                        <span class="detail-value" style="color: var(--danger-color);"><i class="fas fa-clock" style="margin-right: 0.3rem;"></i>${dateActionFormatted}</span>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>

        <!-- Personne à contacter -->
        <div class="detail-card" style="margin-top: 1rem;">
            <div class="detail-card-header">
                <i class="fas fa-phone-alt"></i>
                Personne à Contacter en Cas d'Urgence
            </div>
            <div class="detail-card-body">
                <div class="detail-row">
                    <span class="detail-label">Nom</span>
                    <span class="detail-value">${person.personneContact.nom}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Lien</span>
                    <span class="detail-value">${person.personneContact.lien}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Téléphone</span>
                    <span class="detail-value">${person.personneContact.telephone}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Pièce d'identité</span>
                    <span class="detail-value">${person.personneContact.typePiece} - ${person.personneContact.numeroPiece}</span>
                </div>
            </div>
        </div>

        <!-- Documents -->
        <div class="detail-card" style="margin-top: 1rem;">
            <div class="detail-card-header">
                <i class="fas fa-folder-open"></i>
                Documents Importés
            </div>
            <div class="detail-card-body">
                <div class="documents-grid">
                    <div class="document-item">
                        <img src="${person.documents.photoProfil}" alt="Photo de profil" class="document-img" onclick="openDocumentModal('${person.documents.photoProfil}', 'Photo de profil')">
                        <span class="document-label">Photo de profil</span>
                    </div>
                    <div class="document-item">
                        <div class="document-placeholder" onclick="openDocumentModal('', 'Photo de face')">
                            <i class="fas fa-portrait"></i>
                        </div>
                        <span class="document-label">Photo de face</span>
                        <span class="document-file">${person.documents.photoFace}</span>
                    </div>
                    <div class="document-item">
                        <div class="document-placeholder" onclick="openDocumentModal('', 'Pièce d\\'identité')">
                            <i class="fas fa-id-card"></i>
                        </div>
                        <span class="document-label">Pièce d'identité</span>
                        <span class="document-file">${person.documents.pieceIdentite}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Actions Admin -->
        <div class="detail-card" style="margin-top: 1rem;">
            <div class="detail-card-header">
                <i class="fas fa-user-shield"></i>
                Actions Administrateur
            </div>
            <div class="detail-card-body">
                <p style="margin-bottom: 0.75rem; font-size: 0.85rem; color: var(--text-secondary);">Statut actuel : <strong>${person.statut}</strong></p>
                <div class="admin-actions">
                    <button class="btn-admin btn-admin-approve ${person.statut === 'Approuvé' ? 'btn-admin-active' : ''}" onclick="showActionPopup('${person.id}', 'Approuvé')">
                        <i class="fas fa-check-circle"></i>
                        Approuver
                    </button>
                    <button class="btn-admin btn-admin-suspend ${person.statut === 'Suspendu' ? 'btn-admin-active' : ''}" onclick="showActionPopup('${person.id}', 'Suspendu')">
                        <i class="fas fa-ban"></i>
                        Suspendre
                    </button>
                    <button class="btn-admin btn-admin-reject ${person.statut === 'Refusé' ? 'btn-admin-active' : ''}" onclick="showActionPopup('${person.id}', 'Refusé')">
                        <i class="fas fa-times-circle"></i>
                        Refuser
                    </button>
                </div>
            </div>
        </div>

        <!-- Missions -->
        ${missions.length > 0 ? `
        <div class="detail-card" style="margin-top: 1rem;">
            <div class="detail-card-header">
                <i class="fas fa-tasks"></i>
                Missions (${missions.length})
            </div>
            <div class="detail-card-body">
                ${missions.map(m => {
                    const mStatusClass = m.statut === 'Active' ? 'success' : m.statut === 'Terminée' ? 'info' : 'warning';
                    return `
                        <div class="detail-list-item">
                            <div class="detail-list-icon ${mStatusClass}">
                                <i class="fas fa-clipboard-check"></i>
                            </div>
                            <div class="detail-list-content">
                                <div class="detail-list-title">${m.clientNom} - ${m.poste}</div>
                                <div class="detail-list-sub">${m.statut} · ${formatMoney(m.salaire)}/mois</div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
        ` : ''}
    `;

    container.innerHTML = html;
}

// Modale document
function openDocumentModal(src, title) {
    if (!src) {
        alert('Aperçu non disponible pour ce document.');
        return;
    }
    const modal = document.createElement('div');
    modal.className = 'document-modal';
    modal.innerHTML = `
        <div class="document-modal-overlay" onclick="this.parentElement.remove()"></div>
        <div class="document-modal-content">
            <div class="document-modal-header">
                <h3>${title}</h3>
                <button class="document-modal-close" onclick="this.closest('.document-modal').remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <img src="${src}" alt="${title}" class="document-modal-img">
        </div>
    `;
    document.body.appendChild(modal);
}

// Afficher le popup de confirmation
function showActionPopup(personnelId, newStatus) {
    const db = window.DATABASE;
    if (!db || !db.personnel || !db.personnel[personnelId]) return;

    const person = db.personnel[personnelId];
    const nomComplet = person.prenom + ' ' + person.nom;

    if (person.statut === newStatus) return;

    const config = {
        'Approuvé': {
            icon: 'fa-check-circle',
            color: '#059669',
            title: 'Approuver l\'inscription',
            message: `Voulez-vous approuver l'inscription de <strong>${nomComplet}</strong> ? Son compte sera activé et il pourra recevoir des missions.`,
            btnText: 'Confirmer l\'approbation',
            showReason: false
        },
        'Suspendu': {
            icon: 'fa-ban',
            color: '#d97706',
            title: 'Suspendre le compte',
            message: `Voulez-vous suspendre le compte de <strong>${nomComplet}</strong> ? Il ne pourra plus recevoir de missions.`,
            btnText: 'Confirmer la suspension',
            showReason: true
        },
        'Refusé': {
            icon: 'fa-times-circle',
            color: '#dc2626',
            title: 'Refuser l\'inscription',
            message: `Voulez-vous refuser l'inscription de <strong>${nomComplet}</strong> ? Son compte sera désactivé.`,
            btnText: 'Confirmer le refus',
            showReason: true
        }
    };

    const c = config[newStatus];

    // Supprimer un popup existant
    const existing = document.querySelector('.action-popup');
    if (existing) existing.remove();

    const popup = document.createElement('div');
    popup.className = 'action-popup';
    popup.innerHTML = `
        <div class="action-popup-overlay" onclick="this.parentElement.remove()"></div>
        <div class="action-popup-content">
            <div class="action-popup-icon" style="background-color: ${c.color}20; color: ${c.color};">
                <i class="fas ${c.icon}"></i>
            </div>
            <h3 class="action-popup-title">${c.title}</h3>
            <p class="action-popup-message">${c.message}</p>
            ${c.showReason ? `
                <div class="action-popup-field">
                    <label>Raison (optionnel)</label>
                    <textarea id="actionReason" class="action-popup-textarea" placeholder="Indiquez la raison..."></textarea>
                </div>
            ` : ''}
            <div class="action-popup-buttons">
                <button class="action-popup-btn action-popup-cancel" onclick="this.closest('.action-popup').remove()">
                    Annuler
                </button>
                <button class="action-popup-btn action-popup-confirm" style="background-color: ${c.color};" onclick="confirmAction('${personnelId}', '${newStatus}')">
                    <i class="fas ${c.icon}"></i>
                    ${c.btnText}
                </button>
            </div>
        </div>
    `;
    document.body.appendChild(popup);
}

// Confirmer l'action
function confirmAction(personnelId, newStatus) {
    const db = window.DATABASE;
    if (!db || !db.personnel || !db.personnel[personnelId]) return;

    const person = db.personnel[personnelId];
    const reasonField = document.getElementById('actionReason');
    const raison = reasonField ? reasonField.value.trim() : '';

    if (newStatus === 'Suspendu' || newStatus === 'Refusé') {
        person.raisonSuspension = raison || (newStatus === 'Suspendu' ? 'Suspendu par l\'administrateur' : 'Inscription refusée par l\'administrateur');
        person.dateAction = new Date().toISOString();
    } else {
        delete person.raisonSuspension;
        delete person.dateAction;
    }

    person.statut = newStatus;
    if (newStatus === 'Approuvé') {
        person.dateValidation = Date.now();
    }

    // Fermer le popup
    const popup = document.querySelector('.action-popup');
    if (popup) popup.remove();

    // Rafraichir la page
    viewPersonnelDetail(personnelId);
}
