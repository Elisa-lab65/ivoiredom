// Application principale - Navigation et gestion des pages

class App {
    constructor() {
        this.currentPage = 'dashboard';
        this.pageRenderers = {
            'dashboard': renderDashboard,
            'clients': renderClients,
            'personnel': renderPersonnel,
            'demandes': renderDemandes,
            'matching': renderMatching,
            'missions': renderMissions,
            'paiements': renderPaiements,
            'messagerie': renderMessagerie,
            'litiges': renderLitiges,
            'finances': renderFinances,
            'parametres': renderParametres,
            'logs': renderLogs
        };
        
        this.pageTitles = {
            'dashboard': 'Dashboard',
            'clients': 'Clients',
            'personnel': 'Personnel',
            'demandes': 'Demandes de Service',
            'matching': 'Matching',
            'missions': 'Missions',
            'paiements': 'Paiements',
            'messagerie': 'Messagerie',
            'litiges': 'Litiges',
            'finances': 'Rapports Financiers',
            'parametres': 'Paramètres',
            'logs': 'Logs & Audit'
        };
        
        this.init();
    }

    init() {
        // Navigation items
        this.setupNavigation();
        
        // Menu toggle pour mobile
        this.setupMobileMenu();
        
        // Logout button
        this.setupLogout();
        
        // Charger la page par défaut
        this.renderPage('dashboard');
    }

    setupNavigation() {
        const navItems = document.querySelectorAll('.nav-item');
        
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.getAttribute('data-page');
                if (page) {
                    this.navigateTo(page);
                }
            });
        });
    }

    setupMobileMenu() {
        const menuToggle = document.getElementById('menuToggle');
        const sidebar = document.getElementById('sidebar');
        
        if (menuToggle && sidebar) {
            menuToggle.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });
            
            // Fermer le menu au clic sur un lien (mobile)
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => {
                item.addEventListener('click', () => {
                    if (window.innerWidth <= 1024) {
                        sidebar.classList.remove('active');
                    }
                });
            });
        }
    }

    setupLogout() {
        const logoutBtn = document.getElementById('logoutBtn');
        
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
                    showSuccessPopup('Déconnexion', 'Vous avez été déconnecté avec succès');
                    setTimeout(() => {
                        // Redirection vers la page de connexion
                        console.log('Redirection vers la page de connexion...');
                    }, 1500);
                }
            });
        }
    }

    navigateTo(page) {
        if (this.pageRenderers[page]) {
            this.currentPage = page;
            this.renderPage(page);
            this.updateActiveNav(page);
            this.updatePageTitle(page);
        }
    }

    renderPage(page) {
        const renderer = this.pageRenderers[page];
        if (renderer) {
            try {
                renderer();
            } catch (error) {
                console.error(`Erreur lors du rendu de la page ${page}:`, error);
                this.renderErrorPage();
            }
        } else {
            this.renderErrorPage();
        }
    }

    updateActiveNav(page) {
        // Retirer la classe active de tous les items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        // Ajouter la classe active à l'item sélectionné
        const activeItem = document.querySelector(`[data-page="${page}"]`);
        if (activeItem) {
            activeItem.classList.add('active');
        }
    }

    updatePageTitle(page) {
        const title = this.pageTitles[page] || page;
        const pageTitleElement = document.getElementById('pageTitle');
        
        if (pageTitleElement) {
            pageTitleElement.textContent = title;
        }
        
        // Mettre à jour le titre du document
        document.title = `${title} - IVOIRE DOMICILE`;
    }

    renderErrorPage() {
        const container = document.getElementById('pageContainer');
        container.innerHTML = `
            <div style="text-align: center; padding: 4rem;">
                <i class="fas fa-exclamation-triangle" style="font-size: 4rem; color: var(--danger-color);"></i>
                <h2 style="margin-top: 1rem;">Page non trouvée</h2>
                <p style="color: var(--text-secondary);">La page que vous recherchez n'existe pas.</p>
                <button class="btn btn-primary" onclick="app.navigateTo('dashboard')" style="margin-top: 1rem;">
                    <i class="fas fa-home"></i>
                    Retour au Dashboard
                </button>
            </div>
        `;
    }
}

// Fonction globale pour la navigation (utilisée dans les templates)
function navigateTo(page) {
    if (window.app) {
        window.app.navigateTo(page);
    }
}

// Initialiser l'application au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
    console.log('✅ Application IVOIRE DOMICILE initialisée');
});
