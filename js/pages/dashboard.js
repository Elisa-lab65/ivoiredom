// Page Dashboard

function renderDashboard() {
    const container = document.getElementById('pageContainer');

    // Calculer les statistiques
    const stats = calculateDashboardStats();

    const html = `
        <!-- ========== SECTION : STATISTIQUES CLÉ ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-chart-pie section-icon"></i>
                    <h2 class="section-title">Statistiques Cl&eacute;</h2>
                </div>
            </div>
            <div class="stats-grid stats-grid-6">
                <!-- Total Clients -->
                <div class="stat-card" onclick="navigateTo('clients')" style="cursor:pointer">
                    <div class="stat-header">
                        <div>
                            <div class="stat-title">Total Clients</div>
                            <div class="stat-value">${stats.totalClients}</div>
                        </div>
                        <div class="stat-icon primary">
                            <i class="fas fa-users"></i>
                        </div>
                    </div>
                    <div class="stat-change positive">
                        <i class="fas fa-arrow-up"></i>
                        <span>+12% ce mois</span>
                    </div>
                </div>

                <!-- Personnel Actif -->
                <div class="stat-card" onclick="navigateTo('personnel')" style="cursor:pointer">
                    <div class="stat-header">
                        <div>
                            <div class="stat-title">Personnel Actif</div>
                            <div class="stat-value">${stats.personnelActif}</div>
                        </div>
                        <div class="stat-icon success">
                            <i class="fas fa-user-tie"></i>
                        </div>
                    </div>
                    <div class="stat-change positive">
                        <i class="fas fa-arrow-up"></i>
                        <span>+8% ce mois</span>
                    </div>
                </div>

                <!-- Missions Actives -->
                <div class="stat-card" onclick="navigateTo('missions')" style="cursor:pointer">
                    <div class="stat-header">
                        <div>
                            <div class="stat-title">Missions Actives</div>
                            <div class="stat-value">${stats.missionsActives}</div>
                        </div>
                        <div class="stat-icon warning">
                            <i class="fas fa-briefcase"></i>
                        </div>
                    </div>
                    <div class="stat-change positive">
                        <i class="fas fa-arrow-up"></i>
                        <span>+5% ce mois</span>
                    </div>
                </div>

                <!-- Paiement Valid&eacute; -->
                <div class="stat-card" onclick="navigateTo('paiements')" style="cursor:pointer">
                    <div class="stat-header">
                        <div>
                            <div class="stat-title">Paiements Valid&eacute;s</div>
                            <div class="stat-value">${stats.paiementsValides}</div>
                        </div>
                        <div class="stat-icon info">
                            <i class="fas fa-check-circle"></i>
                        </div>
                    </div>
                    <div class="stat-change positive">
                        <i class="fas fa-arrow-up"></i>
                        <span>${formatMoney(stats.montantPaiementsValides)}</span>
                    </div>
                </div>

                <!-- Revenus Mensuel -->
                <div class="stat-card" onclick="navigateTo('finances')" style="cursor:pointer">
                    <div class="stat-header">
                        <div>
                            <div class="stat-title">Revenus Mensuel</div>
                            <div class="stat-value">${formatMoney(stats.revenuMensuel)}</div>
                        </div>
                        <div class="stat-icon revenue">
                            <i class="fas fa-money-bill-wave"></i>
                        </div>
                    </div>
                    <div class="stat-change positive">
                        <i class="fas fa-arrow-up"></i>
                        <span>+15% ce mois</span>
                    </div>
                </div>

                <!-- Litige & Audit -->
                <div class="stat-card" onclick="navigateTo('litiges')" style="cursor:pointer">
                    <div class="stat-header">
                        <div>
                            <div class="stat-title">Litiges & Audit</div>
                            <div class="stat-value">${stats.litiges}</div>
                        </div>
                        <div class="stat-icon danger">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                    </div>
                    <div class="stat-change ${stats.litiges > 0 ? 'negative' : 'positive'}">
                        <i class="fas fa-${stats.litiges > 0 ? 'exclamation-circle' : 'check'}"></i>
                        <span>${stats.litiges > 0 ? stats.litiges + ' litige(s) ouvert(s)' : 'Aucun litige'}</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- ========== SECTION : ALERTES ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-bell section-icon alert-icon"></i>
                    <h2 class="section-title">Alertes</h2>
                </div>
            </div>
            <div class="alerts-grid">
                <!-- Messages Bloqu&eacute;s -->
                <div class="alert-card alert-card-danger" onclick="navigateTo('messagerie')" style="cursor:pointer">
                    <div class="alert-card-header">
                        <div class="alert-icon-wrapper danger">
                            <i class="fas fa-ban"></i>
                        </div>
                        <div class="alert-card-info">
                            <h3 class="alert-card-title">Messages Bloqu&eacute;s</h3>
                            <p class="alert-card-subtitle">Infractions d&eacute;tect&eacute;es dans la messagerie</p>
                        </div>
                        <div class="alert-card-count danger">${stats.messagesBloques}</div>
                    </div>
                    <div class="alert-card-body">
                        ${renderBlockedMessages()}
                    </div>
                    <div class="alert-card-footer">
                        <button class="btn btn-danger btn-sm" onclick="event.stopPropagation(); navigateTo('messagerie')">
                            <i class="fas fa-eye"></i>
                            Voir les infractions
                        </button>
                    </div>
                </div>

                <!-- Remplacements Demand&eacute;s -->
                <div class="alert-card alert-card-warning" onclick="navigateTo('missions')" style="cursor:pointer">
                    <div class="alert-card-header">
                        <div class="alert-icon-wrapper warning">
                            <i class="fas fa-sync-alt"></i>
                        </div>
                        <div class="alert-card-info">
                            <h3 class="alert-card-title">Remplacements Demand&eacute;s</h3>
                            <p class="alert-card-subtitle">Demandes de remplacement en cours</p>
                        </div>
                        <div class="alert-card-count warning">${stats.remplacementsDemandes}</div>
                    </div>
                    <div class="alert-card-body">
                        ${renderReplacementRequests()}
                    </div>
                    <div class="alert-card-footer">
                        <button class="btn btn-warning btn-sm" onclick="event.stopPropagation(); navigateTo('missions')">
                            <i class="fas fa-eye"></i>
                            G&eacute;rer les remplacements
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- ========== SECTION : ACCÈS RAPIDES ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-th-large section-icon"></i>
                    <h2 class="section-title">Acc&egrave;s Rapides</h2>
                </div>
            </div>
            <div class="quick-access-grid">
                <div class="quick-access-card" onclick="navigateTo('demandes')">
                    <div class="quick-access-icon" style="background: linear-gradient(135deg, #f59e0b, #fbbf24);">
                        <i class="fas fa-clipboard-list"></i>
                    </div>
                    <span class="quick-access-label">Demandes</span>
                    <span class="quick-access-badge warning">${stats.demandesEnAttente}</span>
                </div>

                <div class="quick-access-card" onclick="navigateTo('matching')">
                    <div class="quick-access-icon" style="background: linear-gradient(135deg, #8b5cf6, #a78bfa);">
                        <i class="fas fa-handshake"></i>
                    </div>
                    <span class="quick-access-label">Matching</span>
                </div>

                <div class="quick-access-card" onclick="navigateTo('clients')">
                    <div class="quick-access-icon" style="background: linear-gradient(135deg, #2563eb, #3b82f6);">
                        <i class="fas fa-users"></i>
                    </div>
                    <span class="quick-access-label">Clients</span>
                    <span class="quick-access-badge primary">${stats.totalClients}</span>
                </div>

                <div class="quick-access-card" onclick="navigateTo('personnel')">
                    <div class="quick-access-icon" style="background: linear-gradient(135deg, #10b981, #34d399);">
                        <i class="fas fa-user-tie"></i>
                    </div>
                    <span class="quick-access-label">Personnel</span>
                    <span class="quick-access-badge success">${stats.totalPersonnel}</span>
                </div>

                <div class="quick-access-card" onclick="navigateTo('missions')">
                    <div class="quick-access-icon" style="background: linear-gradient(135deg, #0ea5e9, #38bdf8);">
                        <i class="fas fa-briefcase"></i>
                    </div>
                    <span class="quick-access-label">Missions</span>
                    <span class="quick-access-badge info">${stats.missionsActives}</span>
                </div>

                <div class="quick-access-card" onclick="navigateTo('paiements')">
                    <div class="quick-access-icon" style="background: linear-gradient(135deg, #f97316, #fb923c);">
                        <i class="fas fa-money-check-alt"></i>
                    </div>
                    <span class="quick-access-label">Paiements</span>
                    <span class="quick-access-badge warning">${stats.paiementsEnAttente}</span>
                </div>

                <div class="quick-access-card" onclick="navigateTo('messagerie')">
                    <div class="quick-access-icon" style="background: linear-gradient(135deg, #ef4444, #f87171);">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <span class="quick-access-label">Messagerie</span>
                    <span class="quick-access-badge danger">${stats.messagesBloques}</span>
                </div>

                <div class="quick-access-card" onclick="navigateTo('finances')">
                    <div class="quick-access-icon" style="background: linear-gradient(135deg, #14b8a6, #2dd4bf);">
                        <i class="fas fa-chart-bar"></i>
                    </div>
                    <span class="quick-access-label">Finances</span>
                </div>

                <div class="quick-access-card" onclick="navigateTo('parametres')">
                    <div class="quick-access-icon" style="background: linear-gradient(135deg, #6b7280, #9ca3af);">
                        <i class="fas fa-cog"></i>
                    </div>
                    <span class="quick-access-label">Param&egrave;tres</span>
                </div>

                <div class="quick-access-card" onclick="navigateTo('logs')">
                    <div class="quick-access-icon" style="background: linear-gradient(135deg, #64748b, #94a3b8);">
                        <i class="fas fa-history"></i>
                    </div>
                    <span class="quick-access-label">Logs & Audit</span>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;

    // Mettre à jour les notifications
    updateNotifications();
}

function calculateDashboardStats() {
    const db = window.DATABASE || {};

    const clients = db.clients ? Object.values(db.clients) : [];
    const personnel = db.personnel ? Object.values(db.personnel) : [];
    const missions = db.missions ? Object.values(db.missions) : [];
    const paiements = db.paiements ? Object.values(db.paiements) : [];
    const messages = db.messages ? Object.values(db.messages) : [];
    const litiges = db.litiges ? Object.values(db.litiges) : [];
    const demandes = db.demandes ? Object.values(db.demandes) : [];

    const paiementsValides = paiements.filter(p => p.statut === 'Payé');

    return {
        totalClients: clients.length,
        totalPersonnel: personnel.length,
        personnelActif: personnel.filter(p => p.statut === 'Approuvé').length,
        missionsActives: missions.filter(m => m.statut === 'Active').length,
        paiementsValides: paiementsValides.length,
        montantPaiementsValides: paiementsValides.reduce((sum, p) => sum + p.montant, 0),
        paiementsEnAttente: paiements.filter(p => p.statut === 'En attente').length,
        revenuMensuel: calculateMonthlyRevenue(),
        litiges: litiges.filter(l => l.statut === 'Ouvert').length,
        messagesBloques: messages.filter(m => m.bloque === true).length,
        remplacementsDemandes: missions.filter(m => m.compteurRemplacements > 0).length,
        demandesEnAttente: demandes.filter(d => d.statut === 'Nouvelle' || d.statut === 'En cours').length
    };
}

function calculateMonthlyRevenue() {
    const db = window.DATABASE || {};
    const paiements = db.paiements ? Object.values(db.paiements) : [];

    return paiements
        .filter(p => p.statut === 'Payé')
        .reduce((sum, p) => sum + p.montant, 0);
}

function renderBlockedMessages() {
    const db = window.DATABASE || {};
    const messages = db.messages ? Object.values(db.messages) : [];
    const blockedMessages = messages.filter(m => m.bloque === true);

    if (blockedMessages.length === 0) {
        return '<p class="alert-empty">Aucune infraction d\u00e9tect\u00e9e</p>';
    }

    return blockedMessages.map(msg => {
        const expediteur = findUserById(msg.expediteurId);
        return `
            <div class="alert-item">
                <div class="alert-item-icon danger">
                    <i class="fas fa-exclamation-circle"></i>
                </div>
                <div class="alert-item-content">
                    <p class="alert-item-text">${expediteur}</p>
                    <p class="alert-item-reason">${msg.raisonBlocage || 'Infraction d\u00e9tect\u00e9e'}</p>
                </div>
                <span class="badge-status danger">Bloqu\u00e9</span>
            </div>
        `;
    }).join('');
}

function renderReplacementRequests() {
    const db = window.DATABASE || {};
    const missions = db.missions ? Object.values(db.missions) : [];
    const replacements = missions.filter(m => m.compteurRemplacements > 0);

    if (replacements.length === 0) {
        return '<p class="alert-empty">Aucune demande de remplacement en cours</p>';
    }

    return replacements.map(mission => {
        return `
            <div class="alert-item">
                <div class="alert-item-icon warning">
                    <i class="fas fa-sync-alt"></i>
                </div>
                <div class="alert-item-content">
                    <p class="alert-item-text">Mission: ${mission.personnelNom} - ${mission.poste}</p>
                    <p class="alert-item-reason">${mission.compteurRemplacements} remplacement(s) demand\u00e9(s)</p>
                </div>
                <span class="badge-status warning">En cours</span>
            </div>
        `;
    }).join('');
}

function findUserById(userId) {
    const db = window.DATABASE || {};

    if (db.clients && db.clients[userId]) {
        return db.clients[userId].nomComplet || db.clients[userId].nomUtilisateur;
    }
    if (db.personnel && db.personnel[userId]) {
        return db.personnel[userId].prenom + ' ' + db.personnel[userId].nom;
    }
    return 'Utilisateur inconnu';
}

// ========== SYSTÈME DE NOTIFICATIONS ==========

function updateNotifications() {
    const db = window.DATABASE || {};
    const notifications = generateNotifications(db);

    const badge = document.getElementById('notificationBadge');
    const list = document.getElementById('notificationList');
    const toggle = document.getElementById('notificationToggle');
    const dropdown = document.getElementById('notificationDropdown');
    const markAllBtn = document.getElementById('markAllRead');

    if (badge) {
        badge.textContent = notifications.length;
        badge.style.display = notifications.length > 0 ? 'flex' : 'none';
    }

    if (list) {
        if (notifications.length === 0) {
            list.innerHTML = '<div class="notification-empty"><i class="fas fa-check-circle"></i><p>Aucune notification</p></div>';
        } else {
            list.innerHTML = notifications.map(notif => `
                <div class="notification-item ${notif.type}">
                    <div class="notification-item-icon ${notif.type}">
                        <i class="fas fa-${notif.icon}"></i>
                    </div>
                    <div class="notification-item-content">
                        <p class="notification-item-title">${notif.title}</p>
                        <p class="notification-item-desc">${notif.message}</p>
                    </div>
                </div>
            `).join('');
        }
    }

    // Toggle dropdown
    if (toggle && dropdown) {
        toggle.onclick = (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('active');
        };

        document.addEventListener('click', (e) => {
            if (!dropdown.contains(e.target) && !toggle.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    }

    // Marquer tout comme lu
    if (markAllBtn && badge) {
        markAllBtn.onclick = () => {
            badge.textContent = '0';
            badge.style.display = 'none';
            if (list) {
                list.innerHTML = '<div class="notification-empty"><i class="fas fa-check-circle"></i><p>Aucune notification</p></div>';
            }
        };
    }
}

function generateNotifications(db) {
    const notifications = [];

    // Messages bloqués
    const messages = db.messages ? Object.values(db.messages) : [];
    const blockedCount = messages.filter(m => m.bloque === true).length;
    if (blockedCount > 0) {
        notifications.push({
            type: 'danger',
            icon: 'ban',
            title: 'Messages bloqu\u00e9s',
            message: `${blockedCount} message(s) bloqu\u00e9(s) d\u00e9tect\u00e9(s)`
        });
    }

    // Litiges ouverts
    const litiges = db.litiges ? Object.values(db.litiges) : [];
    const openLitiges = litiges.filter(l => l.statut === 'Ouvert').length;
    if (openLitiges > 0) {
        notifications.push({
            type: 'danger',
            icon: 'exclamation-triangle',
            title: 'Litiges ouverts',
            message: `${openLitiges} litige(s) n\u00e9cessitent votre attention`
        });
    }

    // Demandes en attente
    const demandes = db.demandes ? Object.values(db.demandes) : [];
    const newDemandes = demandes.filter(d => d.statut === 'Nouvelle').length;
    if (newDemandes > 0) {
        notifications.push({
            type: 'warning',
            icon: 'clipboard-list',
            title: 'Nouvelles demandes',
            message: `${newDemandes} nouvelle(s) demande(s) \u00e0 traiter`
        });
    }

    // Paiements en attente
    const paiements = db.paiements ? Object.values(db.paiements) : [];
    const pendingPayments = paiements.filter(p => p.statut === 'En attente').length;
    if (pendingPayments > 0) {
        notifications.push({
            type: 'warning',
            icon: 'money-check-alt',
            title: 'Paiements en attente',
            message: `${pendingPayments} paiement(s) \u00e0 valider`
        });
    }

    // Personnel en attente de validation
    const personnel = db.personnel ? Object.values(db.personnel) : [];
    const pendingPersonnel = personnel.filter(p => p.statut === 'En attente').length;
    if (pendingPersonnel > 0) {
        notifications.push({
            type: 'info',
            icon: 'user-clock',
            title: 'Personnel en attente',
            message: `${pendingPersonnel} profil(s) \u00e0 valider`
        });
    }

    // Personnel suspendu
    const suspendedPersonnel = personnel.filter(p => p.statut === 'Suspendu').length;
    if (suspendedPersonnel > 0) {
        notifications.push({
            type: 'danger',
            icon: 'user-slash',
            title: 'Personnel suspendu',
            message: `${suspendedPersonnel} compte(s) suspendu(s)`
        });
    }

    return notifications;
}

function viewDemande(demandeId) {
    console.log('Voir demande:', demandeId);
    navigateTo('demandes');
}
