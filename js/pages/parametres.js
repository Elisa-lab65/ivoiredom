// Page Param\u00e8tres

function renderParametres() {
    const container = document.getElementById('pageContainer');
    const db = window.DATABASE || {};
    const params = db.parametres || {};
    const admin = db.admins ? Object.values(db.admins)[0] : null;
    const stats = db.stats || {};

    const villes = params.villes || [];
    const postesMaison = params.postes && params.postes.maison ? params.postes.maison : [];
    const postesCommerce = params.postes && params.postes.commerce ? params.postes.commerce : [];

    const html = `
        <button class="btn-back" onclick="navigateTo('dashboard')">
            <i class="fas fa-arrow-left"></i>
            Retour au Dashboard
        </button>

        <!-- ========== PROFIL ADMINISTRATEUR ========== -->
        ${admin ? `
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-user-shield section-icon"></i>
                    <h2 class="section-title">Profil Administrateur</h2>
                </div>
            </div>
            <div class="detail-profile-card">
                <div class="detail-profile-header">
                    <div class="detail-avatar large" style="background: linear-gradient(135deg, #2563eb, #3b82f6);">
                        <i class="fas fa-user-shield"></i>
                    </div>
                    <div class="detail-profile-info">
                        <h2 class="detail-profile-name">${admin.prenom} ${admin.nom}</h2>
                        <p class="detail-profile-username">@${admin.nomUtilisateur}</p>
                        <div class="detail-profile-badges">
                            <span class="badge-status success">${admin.actif ? 'Actif' : 'Inactif'}</span>
                            <span class="badge-type commerce">Super Admin</span>
                        </div>
                    </div>
                </div>
                <div class="detail-profile-stats">
                    <div class="detail-stat-mini">
                        <span class="detail-stat-mini-value">${admin.email}</span>
                        <span class="detail-stat-mini-label">Email</span>
                    </div>
                    <div class="detail-stat-mini">
                        <span class="detail-stat-mini-value">${admin.whatsapp}</span>
                        <span class="detail-stat-mini-label">WhatsApp</span>
                    </div>
                </div>
            </div>
        </div>
        ` : ''}

        <!-- ========== PARAMETRES GENERAUX ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-cog section-icon"></i>
                    <h2 class="section-title">Param\u00e8tres G\u00e9n\u00e9raux</h2>
                </div>
            </div>
            <div class="detail-grid">
                <div class="detail-card">
                    <div class="detail-card-header">
                        <i class="fas fa-info-circle"></i>
                        <h3>Informations de la Plateforme</h3>
                    </div>
                    <div class="detail-card-body">
                        <div class="detail-row">
                            <span class="detail-label">Nom</span>
                            <span class="detail-value">IVOIRE DOMICILE</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Logo</span>
                            <span class="detail-value">${params.logo || 'Non d\u00e9fini'}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">WhatsApp Officiel</span>
                            <span class="detail-value">${params.whatsappOfficiel || 'Non d\u00e9fini'}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Nombre de villes</span>
                            <span class="detail-value">${villes.length}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Postes Maison</span>
                            <span class="detail-value">${postesMaison.length} postes</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Postes Commerce</span>
                            <span class="detail-value">${postesCommerce.length} postes</span>
                        </div>
                    </div>
                </div>

                <!-- Statistiques syst\u00e8me -->
                <div class="detail-card">
                    <div class="detail-card-header">
                        <i class="fas fa-chart-pie"></i>
                        <h3>Statistiques Syst\u00e8me</h3>
                    </div>
                    <div class="detail-card-body">
                        <div class="detail-row">
                            <span class="detail-label">Total Clients</span>
                            <span class="detail-value">${stats.totalClients || 0}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Total Personnel</span>
                            <span class="detail-value">${stats.totalPersonnel || 0}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Personnel Approuv\u00e9</span>
                            <span class="detail-value"><span class="badge-status success">${stats.personnelApprouve || 0}</span></span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Personnel En attente</span>
                            <span class="detail-value"><span class="badge-status warning">${stats.personnelEnAttente || 0}</span></span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Personnel Suspendu</span>
                            <span class="detail-value"><span class="badge-status danger">${stats.personnelSuspendu || 0}</span></span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Missions Actives</span>
                            <span class="detail-value">${stats.missionsActives || 0}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">Revenu du Mois</span>
                            <span class="detail-value">${formatMoney(stats.revenuMois || 0)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- ========== VILLES DISPONIBLES ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-map-marker-alt section-icon"></i>
                    <h2 class="section-title">Villes Disponibles</h2>
                </div>
            </div>
            <div class="detail-card">
                <div class="detail-card-header">
                    <i class="fas fa-city"></i>
                    <h3>Liste des Villes (${villes.length})</h3>
                </div>
                <div class="detail-card-body">
                    ${villes.length === 0
                        ? '<p class="detail-empty-text">Aucune ville configur\u00e9e</p>'
                        : `<div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                            ${villes.map(ville => `
                                <span style="padding: 0.5rem 1rem; background: var(--bg-secondary); border-radius: 8px; display: flex; align-items: center; gap: 0.5rem;">
                                    <i class="fas fa-map-marker-alt" style="color: var(--primary-color);"></i>
                                    ${ville}
                                </span>
                            `).join('')}
                        </div>`
                    }
                </div>
            </div>
        </div>

        <!-- ========== POSTES DISPONIBLES ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-briefcase section-icon"></i>
                    <h2 class="section-title">Postes Disponibles</h2>
                </div>
            </div>
            <div class="detail-grid">
                <!-- Postes Maison -->
                <div class="detail-card">
                    <div class="detail-card-header">
                        <i class="fas fa-home"></i>
                        <h3>Postes Maison (${postesMaison.length})</h3>
                    </div>
                    <div class="detail-card-body">
                        ${postesMaison.length === 0
                            ? '<p class="detail-empty-text">Aucun poste configur\u00e9</p>'
                            : postesMaison.map((poste, i) => `
                                <div class="detail-list-item">
                                    <div class="detail-list-icon success">
                                        <span style="font-weight: 700; font-size: 0.8rem;">${i + 1}</span>
                                    </div>
                                    <div class="detail-list-content">
                                        <p class="detail-list-title">${poste}</p>
                                    </div>
                                </div>
                            `).join('')
                        }
                    </div>
                </div>

                <!-- Postes Commerce -->
                <div class="detail-card">
                    <div class="detail-card-header">
                        <i class="fas fa-store"></i>
                        <h3>Postes Commerce (${postesCommerce.length})</h3>
                    </div>
                    <div class="detail-card-body">
                        ${postesCommerce.length === 0
                            ? '<p class="detail-empty-text">Aucun poste configur\u00e9</p>'
                            : postesCommerce.map((poste, i) => `
                                <div class="detail-list-item">
                                    <div class="detail-list-icon info">
                                        <span style="font-weight: 700; font-size: 0.8rem;">${i + 1}</span>
                                    </div>
                                    <div class="detail-list-content">
                                        <p class="detail-list-title">${poste}</p>
                                    </div>
                                </div>
                            `).join('')
                        }
                    </div>
                </div>
            </div>
        </div>

        <!-- ========== COMMISSIONS ========== -->
        <div class="dashboard-section">
            <div class="section-header">
                <div class="section-title-wrapper">
                    <i class="fas fa-percentage section-icon"></i>
                    <h2 class="section-title">Grille des Commissions</h2>
                </div>
            </div>
            <div class="detail-grid">
                <div class="detail-card">
                    <div class="detail-card-header">
                        <i class="fas fa-handshake"></i>
                        <h3>Commission Mise en Relation</h3>
                    </div>
                    <div class="detail-card-body">
                        <div class="detail-list-item">
                            <div class="detail-list-content">
                                <p class="detail-list-title">Salaire 20 000 - 50 000 FCFA</p>
                            </div>
                            <strong>10 000 FCFA</strong>
                        </div>
                        <div class="detail-list-item">
                            <div class="detail-list-content">
                                <p class="detail-list-title">Salaire 51 000 - 75 000 FCFA</p>
                            </div>
                            <strong>15 000 FCFA</strong>
                        </div>
                        <div class="detail-list-item">
                            <div class="detail-list-content">
                                <p class="detail-list-title">Salaire 76 000 - 100 000 FCFA</p>
                            </div>
                            <strong>20 000 FCFA</strong>
                        </div>
                        <div class="detail-list-item">
                            <div class="detail-list-content">
                                <p class="detail-list-title">Salaire 101 000 - 150 000 FCFA</p>
                            </div>
                            <strong>25 000 FCFA</strong>
                        </div>
                        <div class="detail-list-item">
                            <div class="detail-list-content">
                                <p class="detail-list-title">Salaire 151 000+ FCFA</p>
                            </div>
                            <strong>30 000 FCFA</strong>
                        </div>
                    </div>
                </div>

                <div class="detail-card">
                    <div class="detail-card-header">
                        <i class="fas fa-coins"></i>
                        <h3>Autres Commissions</h3>
                    </div>
                    <div class="detail-card-body">
                        <div class="detail-list-item">
                            <div class="detail-list-icon warning">
                                <i class="fas fa-cogs"></i>
                            </div>
                            <div class="detail-list-content">
                                <p class="detail-list-title">Commission de Fonctionnement</p>
                                <p class="detail-list-sub">Pr\u00e9lev\u00e9e mensuellement sur le salaire</p>
                            </div>
                            <strong>20%</strong>
                        </div>
                        <div class="detail-list-item">
                            <div class="detail-list-icon info">
                                <i class="fas fa-car"></i>
                            </div>
                            <div class="detail-list-content">
                                <p class="detail-list-title">Frais de Transport</p>
                                <p class="detail-list-sub">Pay\u00e9 par le client \u00e0 la mise en place</p>
                            </div>
                            <strong>5 000 FCFA</strong>
                        </div>
                        <div class="detail-list-item">
                            <div class="detail-list-icon danger">
                                <i class="fas fa-sync-alt"></i>
                            </div>
                            <div class="detail-list-content">
                                <p class="detail-list-title">Remplacement</p>
                                <p class="detail-list-sub">3 remplacements gratuits inclus par mission</p>
                            </div>
                            <strong>3 max</strong>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.innerHTML = html;
}
