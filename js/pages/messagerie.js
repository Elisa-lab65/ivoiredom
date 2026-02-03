// Page Messagerie

let messageFilters = {
    search: '',
    statut: ''
};

function getMessageUserName(userId, userType, db) {
    if (userType === 'client' && db.clients && db.clients[userId]) {
        return db.clients[userId].nomComplet;
    }
    if (userType === 'personnel' && db.personnel && db.personnel[userId]) {
        const p = db.personnel[userId];
        return p.prenom + ' ' + p.nom;
    }
    return 'Inconnu';
}

function renderMessagerie() {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};
    const allMessages = db.messages ? Object.values(db.messages) : [];

    // Appliquer les filtres
    const messages = allMessages.filter(msg => {
        const expediteur = getMessageUserName(msg.expediteurId, msg.expediteurType, db);
        const destinataire = getMessageUserName(msg.destinataireId, msg.destinataireType, db);
        const matchSearch = !messageFilters.search ||
            expediteur.toLowerCase().includes(messageFilters.search.toLowerCase()) ||
            destinataire.toLowerCase().includes(messageFilters.search.toLowerCase()) ||
            msg.contenu.toLowerCase().includes(messageFilters.search.toLowerCase());
        const matchStatut = !messageFilters.statut ||
            (messageFilters.statut === 'bloque' && msg.bloque === true) ||
            (messageFilters.statut === 'normal' && msg.bloque !== true);
        return matchSearch && matchStatut;
    });

    const hasActiveFilters = messageFilters.search || messageFilters.statut;
    const totalBloques = allMessages.filter(m => m.bloque === true).length;

    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>

        <!-- Stats messagerie -->
        <div class="stats-grid" style="margin-bottom: 1.5rem;">
            <div class="stat-card">
                <div class="stat-header">
                    <div>
                        <div class="stat-title">Total Messages</div>
                        <div class="stat-value">${allMessages.length}</div>
                    </div>
                    <div class="stat-icon primary">
                        <i class="fas fa-envelope"></i>
                    </div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div>
                        <div class="stat-title">Messages Envoy\u00e9s</div>
                        <div class="stat-value">${allMessages.filter(m => !m.bloque).length}</div>
                    </div>
                    <div class="stat-icon success">
                        <i class="fas fa-check-circle"></i>
                    </div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-header">
                    <div>
                        <div class="stat-title">Messages Bloqu\u00e9s</div>
                        <div class="stat-value">${totalBloques}</div>
                    </div>
                    <div class="stat-icon danger">
                        <i class="fas fa-ban"></i>
                    </div>
                </div>
            </div>
        </div>

        <div class="table-container">
            <div class="table-header">
                <h2 class="table-title">Messagerie</h2>
                <div class="table-actions">
                    <span class="table-count">${hasActiveFilters ? messages.length + ' / ' + allMessages.length : allMessages.length} message(s)</span>
                </div>
            </div>

            <!-- Barre de filtres -->
            <div class="filters-bar">
                <div class="filter-search">
                    <i class="fas fa-search"></i>
                    <input type="text" id="messageSearch" class="filter-input" placeholder="Rechercher par exp\u00e9diteur, destinataire ou contenu..." value="${messageFilters.search}">
                </div>
                <div class="filter-group">
                    <select id="filterMessageStatut" class="filter-select">
                        <option value="">Tous les messages</option>
                        <option value="normal" ${messageFilters.statut === 'normal' ? 'selected' : ''}>Envoy\u00e9s</option>
                        <option value="bloque" ${messageFilters.statut === 'bloque' ? 'selected' : ''}>Bloqu\u00e9s</option>
                    </select>
                    ${hasActiveFilters ? `
                        <button class="btn-filter-reset" id="resetMessageFilters" title="R\u00e9initialiser les filtres">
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
                            <th>Exp\u00e9diteur</th>
                            <th>Destinataire</th>
                            <th>Message</th>
                            <th>Date</th>
                            <th>Statut</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${messages.length === 0
                            ? '<tr><td colspan="6" class="text-center">Aucun message trouv\u00e9</td></tr>'
                            : messages.map(msg => {
                                const expediteur = getMessageUserName(msg.expediteurId, msg.expediteurType, db);
                                const destinataire = getMessageUserName(msg.destinataireId, msg.destinataireType, db);
                                const statusClass = msg.bloque ? 'danger' : 'success';
                                const statusText = msg.bloque ? 'Bloqu\u00e9' : 'Envoy\u00e9';
                                const typeExp = msg.expediteurType === 'client' ? 'Client' : 'Personnel';
                                const typeDest = msg.destinataireType === 'client' ? 'Client' : 'Personnel';
                                const contenuApercu = msg.contenu.length > 40 ? msg.contenu.substring(0, 40) + '...' : msg.contenu;
                                return `
                                    <tr class="clickable-row" onclick="viewMessageDetail('${msg.id}')">
                                        <td>
                                            <div class="user-cell">
                                                <div class="user-avatar" style="background: linear-gradient(135deg, ${msg.expediteurType === 'client' ? '#2563eb, #3b82f6' : '#10b981, #34d399'});">
                                                    ${expediteur.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <div class="user-name">${expediteur}</div>
                                                    <div class="user-sub">${typeExp}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div>
                                                <div class="user-name">${destinataire}</div>
                                                <div class="user-sub">${typeDest}</div>
                                            </div>
                                        </td>
                                        <td>
                                            <span ${msg.bloque ? 'style="color: var(--danger-color);"' : ''}>${contenuApercu}</span>
                                            ${msg.bloque ? '<br><span class="user-sub" style="color: var(--danger-color);"><i class="fas fa-exclamation-triangle"></i> ' + (msg.raisonBlocage || 'Infraction') + '</span>' : ''}
                                        </td>
                                        <td>${formatDate(msg.dateEnvoi)}</td>
                                        <td><span class="badge-status ${statusClass}">${statusText}</span></td>
                                        <td>
                                            <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); viewMessageDetail('${msg.id}')">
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
    setupMessageFilters();
}

function setupMessageFilters() {
    const searchInput = document.getElementById('messageSearch');
    const filterStatut = document.getElementById('filterMessageStatut');
    const resetBtn = document.getElementById('resetMessageFilters');

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            messageFilters.search = e.target.value;
            renderMessagerie();
            const newInput = document.getElementById('messageSearch');
            if (newInput) {
                newInput.focus();
                newInput.setSelectionRange(newInput.value.length, newInput.value.length);
            }
        });
    }

    if (filterStatut) {
        filterStatut.addEventListener('change', (e) => {
            messageFilters.statut = e.target.value;
            renderMessagerie();
        });
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            messageFilters = { search: '', statut: '' };
            renderMessagerie();
        });
    }
}

// ========== PAGE DETAIL MESSAGE ==========

function viewMessageDetail(messageId) {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};

    const msg = db.messages ? db.messages[messageId] : null;
    if (!msg) {
        container.innerHTML = `
            <button class="btn-back" onclick="renderMessagerie()">
                <i class="fas fa-arrow-left"></i>
                Retour \u00e0 la liste
            </button>
            <div class="detail-empty">
                <i class="fas fa-envelope"></i>
                <h3>Message introuvable</h3>
                <p>Ce message n'existe pas ou a \u00e9t\u00e9 supprim\u00e9.</p>
            </div>
        `;
        return;
    }

    const expediteur = getMessageUserName(msg.expediteurId, msg.expediteurType, db);
    const destinataire = getMessageUserName(msg.destinataireId, msg.destinataireType, db);
    const statusClass = msg.bloque ? 'danger' : 'success';
    const statusText = msg.bloque ? 'Bloqu\u00e9' : 'Envoy\u00e9';

    // Infos compl\u00e8tes de l'exp\u00e9diteur et destinataire
    let expDetail = null;
    let destDetail = null;
    if (msg.expediteurType === 'client' && db.clients) expDetail = db.clients[msg.expediteurId];
    if (msg.expediteurType === 'personnel' && db.personnel) expDetail = db.personnel[msg.expediteurId];
    if (msg.destinataireType === 'client' && db.clients) destDetail = db.clients[msg.destinataireId];
    if (msg.destinataireType === 'personnel' && db.personnel) destDetail = db.personnel[msg.destinataireId];

    // Mettre a jour le titre
    const pageTitleEl = document.getElementById('pageTitle');
    if (pageTitleEl) pageTitleEl.textContent = 'Message - ' + msg.id;

    const html = `
        <button class="btn-back" onclick="renderMessagerie(); document.getElementById('pageTitle').textContent='Messagerie';">
            <i class="fas fa-arrow-left"></i>
            Retour \u00e0 la messagerie
        </button>

        <!-- En-tete message -->
        <div class="detail-profile-card">
            <div class="detail-profile-header">
                <div class="detail-avatar large" style="background: linear-gradient(135deg, ${msg.bloque ? '#ef4444, #f87171' : '#10b981, #34d399'});">
                    <i class="fas fa-${msg.bloque ? 'ban' : 'envelope'}"></i>
                </div>
                <div class="detail-profile-info">
                    <h2 class="detail-profile-name">${expediteur} <i class="fas fa-arrow-right" style="font-size: 0.9rem; color: var(--text-secondary);"></i> ${destinataire}</h2>
                    <p class="detail-profile-username">${msg.id} - ${formatDate(msg.dateEnvoi)}</p>
                    <div class="detail-profile-badges">
                        <span class="badge-status ${statusClass}">${statusText}</span>
                        ${msg.bloque ? `<span class="badge-status danger"><i class="fas fa-exclamation-triangle"></i> ${msg.raisonBlocage || 'Infraction d\u00e9tect\u00e9e'}</span>` : ''}
                    </div>
                </div>
            </div>
        </div>

        <!-- Contenu du message -->
        <div class="detail-card" style="margin-bottom: 1.5rem;">
            <div class="detail-card-header">
                <i class="fas fa-comment-dots"></i>
                <h3>Contenu du Message</h3>
            </div>
            <div class="detail-card-body">
                <div style="padding: 1rem; background: var(--bg-secondary); border-radius: 8px; border-left: 4px solid ${msg.bloque ? 'var(--danger-color)' : 'var(--primary-color)'};">
                    <p style="font-size: 1rem; line-height: 1.6; ${msg.bloque ? 'color: var(--danger-color);' : ''}">${msg.contenu}</p>
                </div>
                ${msg.bloque ? `
                <div style="margin-top: 1rem; padding: 0.75rem; background: rgba(239, 68, 68, 0.1); border-radius: 8px; display: flex; align-items: center; gap: 0.75rem;">
                    <i class="fas fa-shield-alt" style="color: var(--danger-color); font-size: 1.2rem;"></i>
                    <div>
                        <p style="font-weight: 600; color: var(--danger-color);">Message bloqu\u00e9 par le syst\u00e8me</p>
                        <p class="user-sub">Raison : ${msg.raisonBlocage || 'Infraction d\u00e9tect\u00e9e'}</p>
                    </div>
                </div>
                ` : ''}
            </div>
        </div>

        <!-- Exp\u00e9diteur & Destinataire -->
        <div class="detail-grid">
            <!-- Exp\u00e9diteur -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-paper-plane"></i>
                    <h3>Exp\u00e9diteur</h3>
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">Nom</span>
                        <span class="detail-value">${expediteur}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Type</span>
                        <span class="detail-value"><span class="badge-type ${msg.expediteurType === 'client' ? 'particulier' : 'commerce'}">${msg.expediteurType === 'client' ? 'Client' : 'Personnel'}</span></span>
                    </div>
                    ${expDetail && expDetail.whatsapp ? `
                    <div class="detail-row">
                        <span class="detail-label">WhatsApp</span>
                        <span class="detail-value">${expDetail.whatsapp}</span>
                    </div>
                    ` : ''}
                    ${expDetail && expDetail.statut ? `
                    <div class="detail-row">
                        <span class="detail-label">Statut</span>
                        <span class="detail-value"><span class="badge-status ${expDetail.statut === 'actif' || expDetail.statut === 'Approuv\u00e9' ? 'success' : expDetail.statut === 'Suspendu' ? 'danger' : 'warning'}">${expDetail.statut}</span></span>
                    </div>
                    ` : ''}
                </div>
            </div>

            <!-- Destinataire -->
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-inbox"></i>
                    <h3>Destinataire</h3>
                </div>
                <div class="detail-card-body">
                    <div class="detail-row">
                        <span class="detail-label">Nom</span>
                        <span class="detail-value">${destinataire}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">Type</span>
                        <span class="detail-value"><span class="badge-type ${msg.destinataireType === 'client' ? 'particulier' : 'commerce'}">${msg.destinataireType === 'client' ? 'Client' : 'Personnel'}</span></span>
                    </div>
                    ${destDetail && destDetail.whatsapp ? `
                    <div class="detail-row">
                        <span class="detail-label">WhatsApp</span>
                        <span class="detail-value">${destDetail.whatsapp}</span>
                    </div>
                    ` : ''}
                    ${destDetail && destDetail.statut ? `
                    <div class="detail-row">
                        <span class="detail-label">Statut</span>
                        <span class="detail-value"><span class="badge-status ${destDetail.statut === 'actif' || destDetail.statut === 'Approuv\u00e9' ? 'success' : destDetail.statut === 'Suspendu' ? 'danger' : 'warning'}">${destDetail.statut}</span></span>
                    </div>
                    ` : ''}
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}
