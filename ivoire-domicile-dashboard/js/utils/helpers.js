// Fonctions utilitaires

// Formater une date
function formatDate(date) {
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(date).toLocaleDateString('fr-FR', options);
}

// Formater un montant en FCFA
function formatMoney(amount) {
    return new Intl.NumberFormat('fr-FR', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount) + ' FCFA';
}

// Afficher la date actuelle
function updateCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        dateElement.textContent = formatDate(new Date());
    }
}

// Popup de succès
function showSuccessPopup(title, message) {
    const popup = document.getElementById('successPopup');
    const popupTitle = document.getElementById('popupTitle');
    const popupMessage = document.getElementById('popupMessage');
    
    if (popup && popupTitle && popupMessage) {
        popupTitle.textContent = title;
        popupMessage.textContent = message;
        popup.classList.add('active');
    }
}

function closePopup() {
    const popup = document.getElementById('successPopup');
    if (popup) {
        popup.classList.remove('active');
    }
}

// Calculer le pourcentage de changement
function calculatePercentageChange(current, previous) {
    if (previous === 0) return 0;
    return ((current - previous) / previous * 100).toFixed(1);
}

// Obtenir le badge de statut approprié
function getStatusBadge(status) {
    const statusMap = {
        'active': 'success',
        'actif': 'success',
        'completed': 'success',
        'terminé': 'success',
        'pending': 'warning',
        'en_attente': 'warning',
        'en_cours': 'info',
        'in_progress': 'info',
        'cancelled': 'danger',
        'annulé': 'danger',
        'rejected': 'danger',
        'rejeté': 'danger'
    };
    
    return statusMap[status.toLowerCase()] || 'info';
}

// Mettre à jour les badges de navigation
function updateNavigationBadges() {
    // Clients
    const badgeClients = document.getElementById('badgeClients');
    if (badgeClients && window.DB && window.DB.clients) {
        badgeClients.textContent = window.DB.clients.length;
    }
    
    // Personnel
    const badgePersonnel = document.getElementById('badgePersonnel');
    if (badgePersonnel && window.DB && window.DB.personnel) {
        badgePersonnel.textContent = window.DB.personnel.length;
    }
    
    // Demandes
    const badgeDemandes = document.getElementById('badgeDemandes');
    if (badgeDemandes && window.DB && window.DB.demandes) {
        const pendingDemandes = window.DB.demandes.filter(d => d.statut === 'en_attente').length;
        badgeDemandes.textContent = pendingDemandes;
        if (pendingDemandes === 0) {
            badgeDemandes.style.display = 'none';
        }
    }
    
    // Missions
    const badgeMissions = document.getElementById('badgeMissions');
    if (badgeMissions && window.DB && window.DB.missions) {
        const activeMissions = window.DB.missions.filter(m => m.statut === 'en_cours').length;
        badgeMissions.textContent = activeMissions;
        if (activeMissions === 0) {
            badgeMissions.style.display = 'none';
        }
    }
    
    // Paiements
    const badgePaiements = document.getElementById('badgePaiements');
    if (badgePaiements && window.DB && window.DB.paiements) {
        const pendingPaiements = window.DB.paiements.filter(p => p.statut === 'en_attente').length;
        badgePaiements.textContent = pendingPaiements;
        if (pendingPaiements === 0) {
            badgePaiements.style.display = 'none';
        }
    }
    
    // Messages
    const badgeMessages = document.getElementById('badgeMessages');
    if (badgeMessages && window.DB && window.DB.messages) {
        const unreadMessages = window.DB.messages.filter(m => !m.lu).length;
        badgeMessages.textContent = unreadMessages;
        if (unreadMessages === 0) {
            badgeMessages.style.display = 'none';
        }
    }
    
    // Litiges
    const badgeLitiges = document.getElementById('badgeLitiges');
    if (badgeLitiges && window.DB && window.DB.litiges) {
        const openLitiges = window.DB.litiges.filter(l => l.statut === 'ouvert').length;
        badgeLitiges.textContent = openLitiges;
        if (openLitiges === 0) {
            badgeLitiges.style.display = 'none';
        }
    }
}

// Initialiser au chargement
document.addEventListener('DOMContentLoaded', () => {
    updateCurrentDate();
    updateNavigationBadges();
    
    // Mettre à jour la date toutes les minutes
    setInterval(updateCurrentDate, 60000);
});
