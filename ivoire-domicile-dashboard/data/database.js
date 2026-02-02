// ================================================================
// DONNÉES FICTIVES - IVOIRE DOMICILE
// Basées sur le cahier des charges officiel
// ================================================================

const DATABASE = {
    // ========== ADMINISTRATEURS ==========
    admins: {
        admin_001: {
            id: "admin_001",
            nomUtilisateur: "admin",
            pin: "1234", // En production : hash bcrypt
            nom: "Kouassi",
            prenom: "Jean",
            email: "admin@ivoiredomicile.ci",
            whatsapp: "+225 07 00 00 00 00",
            role: "super_admin",
            dateCreation: 1706000000000,
            actif: true
        }
    },

    // ========== CLIENTS ==========
    clients: {
        client_001: {
            id: "client_001",
            nomUtilisateur: "marie.diabate",
            pin: "5678",
            nomComplet: "Diabaté Marie",
            whatsapp: "+225 07 07 11 22 33",
            ville: "Abidjan",
            quartier: "Cocody",
            typeCompte: "Particulier",
            dateInscription: 1738000000000,
            statut: "actif",
            nombreDemandes: 2
        },
        client_002: {
            id: "client_002",
            nomUtilisateur: "commerce.plateau",
            pin: "4321",
            nomComplet: "Boutique Excellence",
            whatsapp: "+225 07 08 22 33 44",
            ville: "Abidjan",
            quartier: "Plateau",
            typeCompte: "Commerce",
            dateInscription: 1738100000000,
            statut: "actif",
            nombreDemandes: 1
        },
        client_003: {
            id: "client_003",
            nomUtilisateur: "aya.kone",
            pin: "9999",
            nomComplet: "Koné Aya",
            whatsapp: "+225 07 09 33 44 55",
            ville: "Abidjan",
            quartier: "Marcory",
            typeCompte: "Particulier",
            dateInscription: 1737900000000,
            statut: "actif",
            nombreDemandes: 3
        }
    },

    // ========== PERSONNEL ==========
    personnel: {
        pers_001: {
            id: "pers_001",
            nomUtilisateur: "adjoua.yao",
            pin: "1111",
            nom: "Yao",
            prenom: "Adjoua",
            sexe: "F",
            dateNaissance: "1985-03-15",
            ville: "Abidjan",
            zone: "Cocody",
            whatsapp: "+225 07 07 12 34 56",
            photoProfil: "https://i.pravatar.cc/150?img=20",
            
            // Infos professionnelles
            poste: "Femme de ménage",
            salaireFixe: 75000,
            typeMission: ["Mensuelle"],
            modeTravail: ["Dormir sur place", "Venir travailler et rentrer"],
            disponibilite: "Disponible immédiatement",
            
            // Documents
            documents: {
                pieceIdentite: "doc_001_cni.jpg",
                photoFace: "doc_001_face.jpg",
                photoProfil: "https://i.pravatar.cc/150?img=20"
            },
            
            // Personne à contacter
            personneContact: {
                nom: "Yao Kouadio",
                lien: "Frère",
                telephone: "+225 07 08 23 45 67",
                typePiece: "CNI",
                numeroPiece: "CI001234567"
            },
            
            statut: "En attente",
            dateInscription: 1738050000000,
            nombreMissions: 0
        },
        pers_002: {
            id: "pers_002",
            nomUtilisateur: "seydou.bamba",
            pin: "2222",
            nom: "Bamba",
            prenom: "Seydou",
            sexe: "M",
            dateNaissance: "1990-07-22",
            ville: "Abidjan",
            zone: "Yopougon",
            whatsapp: "+225 07 09 34 56 78",
            photoProfil: "https://i.pravatar.cc/150?img=13",
            
            poste: "Vendeur de magasin",
            salaireFixe: 120000,
            typeMission: ["Mensuelle"],
            modeTravail: ["Venir travailler et rentrer"],
            disponibilite: "Disponible dans 1 semaine",
            
            documents: {
                pieceIdentite: "doc_002_cni.jpg",
                photoFace: "doc_002_face.jpg",
                photoProfil: "https://i.pravatar.cc/150?img=13"
            },
            
            personneContact: {
                nom: "Bamba Fatou",
                lien: "Épouse",
                telephone: "+225 07 10 45 67 89",
                typePiece: "CNI",
                numeroPiece: "CI002234567"
            },
            
            statut: "Approuvé",
            dateInscription: 1738060000000,
            dateValidation: 1738070000000,
            nombreMissions: 3
        },
        pers_003: {
            id: "pers_003",
            nomUtilisateur: "afi.kouame",
            pin: "3333",
            nom: "Kouamé",
            prenom: "Afi",
            sexe: "F",
            dateNaissance: "1995-11-10",
            ville: "Abidjan",
            zone: "Abobo",
            whatsapp: "+225 07 11 56 78 90",
            photoProfil: "https://i.pravatar.cc/150?img=27",
            
            poste: "Serveuse de bar",
            salaireFixe: 65000,
            typeMission: ["Mensuelle", "Ponctuelle"],
            modeTravail: ["Venir travailler et rentrer"],
            disponibilite: "Disponible immédiatement",
            
            documents: {
                pieceIdentite: "doc_003_cni.jpg",
                photoFace: "doc_003_face.jpg",
                photoProfil: "https://i.pravatar.cc/150?img=27"
            },
            
            personneContact: {
                nom: "Kouamé Koffi",
                lien: "Père",
                telephone: "+225 07 12 67 89 01",
                typePiece: "CNI",
                numeroPiece: "CI003234567"
            },
            
            statut: "Approuvé",
            dateInscription: 1738040000000,
            dateValidation: 1738045000000,
            nombreMissions: 5
        },
        pers_004: {
            id: "pers_004",
            nomUtilisateur: "marie.nguessan",
            pin: "4444",
            nom: "N'guessan",
            prenom: "Marie",
            sexe: "F",
            dateNaissance: "1988-05-20",
            ville: "Abidjan",
            zone: "Cocody",
            whatsapp: "+225 05 04 78 90 12",
            photoProfil: "https://i.pravatar.cc/150?img=44",
            
            poste: "Femme de ménage",
            salaireFixe: 85000,
            typeMission: ["Mensuelle"],
            modeTravail: ["Dormir sur place"],
            disponibilite: "Disponible immédiatement",
            
            documents: {
                pieceIdentite: "doc_004_cni.jpg",
                photoFace: "doc_004_face.jpg",
                photoProfil: "https://i.pravatar.cc/150?img=44"
            },
            
            personneContact: {
                nom: "N'guessan Jean",
                lien: "Mari",
                telephone: "+225 05 05 89 01 23",
                typePiece: "CNI",
                numeroPiece: "CI004234567"
            },
            
            statut: "Approuvé",
            dateInscription: 1737950000000,
            dateValidation: 1737960000000,
            nombreMissions: 8
        },
        pers_005: {
            id: "pers_005",
            nomUtilisateur: "issouf.toure",
            pin: "5555",
            nom: "Touré",
            prenom: "Issouf",
            sexe: "M",
            dateNaissance: "1982-09-08",
            ville: "Abidjan",
            zone: "Marcory",
            whatsapp: "+225 05 06 90 12 34",
            photoProfil: "https://i.pravatar.cc/150?img=60",
            
            poste: "Homme de ménage",
            salaireFixe: 70000,
            typeMission: ["Mensuelle", "Ponctuelle"],
            modeTravail: ["Venir travailler et rentrer"],
            disponibilite: "Disponible dans 2 semaines",
            
            documents: {
                pieceIdentite: "doc_005_cni.jpg",
                photoFace: "doc_005_face.jpg",
                photoProfil: "https://i.pravatar.cc/150?img=60"
            },
            
            personneContact: {
                nom: "Touré Mariam",
                lien: "Sœur",
                telephone: "+225 05 07 01 23 45",
                typePiece: "CNI",
                numeroPiece: "CI005234567"
            },
            
            statut: "Approuvé",
            dateInscription: 1737900000000,
            dateValidation: 1737910000000,
            nombreMissions: 12
        },
        pers_006: {
            id: "pers_006",
            nomUtilisateur: "fatoumata.diallo",
            pin: "6666",
            nom: "Diallo",
            prenom: "Fatoumata",
            sexe: "F",
            dateNaissance: "1992-12-03",
            ville: "Abidjan",
            zone: "Plateau",
            whatsapp: "+225 07 13 01 23 45",
            photoProfil: "https://i.pravatar.cc/150?img=32",
            
            poste: "Caissière",
            salaireFixe: 90000,
            typeMission: ["Mensuelle"],
            modeTravail: ["Venir travailler et rentrer"],
            disponibilite: "Suspendu",
            
            documents: {
                pieceIdentite: "doc_006_cni.jpg",
                photoFace: "doc_006_face.jpg",
                photoProfil: "https://i.pravatar.cc/150?img=32"
            },
            
            personneContact: {
                nom: "Diallo Mamadou",
                lien: "Frère",
                telephone: "+225 07 14 12 34 56",
                typePiece: "CNI",
                numeroPiece: "CI006234567"
            },
            
            statut: "Suspendu",
            raisonSuspension: "Tentative de partage de numéro WhatsApp",
            dateInscription: 1737850000000,
            nombreMissions: 2
        }
    },

    // ========== DEMANDES DE RECRUTEMENT ==========
    demandes: {
        dem_001: {
            id: "dem_001",
            clientId: "client_001",
            clientNom: "Diabaté Marie",
            poste: "Femme de ménage",
            ville: "Abidjan",
            quartier: "Cocody",
            budgetMaximum: 80000,
            modeTravail: "Dormir sur place",
            description: "Recherche femme de ménage sérieuse et expérimentée pour entretien maison 4 pièces",
            statut: "Nouvelle",
            dateCreation: 1738080000000
        },
        dem_002: {
            id: "dem_002",
            clientId: "client_002",
            clientNom: "Boutique Excellence",
            poste: "Vendeur de magasin",
            ville: "Abidjan",
            quartier: "Plateau",
            budgetMaximum: 120000,
            modeTravail: "Venir travailler et rentrer",
            description: "Vendeur pour boutique de vêtements, expérience requise",
            statut: "En cours",
            dateCreation: 1738090000000,
            personnelPropose: "pers_002"
        },
        dem_003: {
            id: "dem_003",
            clientId: "client_003",
            clientNom: "Koné Aya",
            poste: "Serveuse de bar",
            ville: "Abidjan",
            quartier: "Marcory",
            budgetMaximum: 70000,
            modeTravail: "Venir travailler et rentrer",
            description: "Serveuse pour petit bar restaurant",
            statut: "Confirmée",
            dateCreation: 1738070000000,
            personnelConfirme: "pers_003",
            dateConfirmation: 1738075000000
        }
    },

    // ========== MISSIONS ==========
    missions: {
        miss_001: {
            id: "miss_001",
            demandeId: "dem_003",
            clientId: "client_003",
            clientNom: "Koné Aya",
            personnelId: "pers_003",
            personnelNom: "Kouamé Afi",
            poste: "Serveuse de bar",
            salaireFixe: 65000,
            modeTravail: "Venir travailler et rentrer",
            
            // Commissions
            commissionMiseRelation: 10000, // 20-50k = 10k
            fraisTransport: 5000,
            commissionFonctionnement: 0, // Pas encore validée
            
            dateDebut: 1738100000000,
            statut: "Active",
            typeMission: "Mensuelle",
            compteurRemplacements: 0,
            dateCreation: 1738075000000
        }
    },

    // ========== PAIEMENTS ==========
    paiements: {
        pay_001: {
            id: "pay_001",
            missionId: "miss_001",
            clientId: "client_003",
            type: "Commission mise en relation",
            montant: 10000,
            statut: "Payé",
            datePaiement: 1738075000000,
            adminValidateur: "admin_001"
        },
        pay_002: {
            id: "pay_002",
            missionId: "miss_001",
            clientId: "client_003",
            type: "Frais transport",
            montant: 5000,
            statut: "Payé",
            datePaiement: 1738075000000,
            adminValidateur: "admin_001"
        },
        pay_003: {
            id: "pay_003",
            missionId: "miss_001",
            clientId: "client_003",
            type: "Commission fonctionnement",
            montant: 13000, // 20% de 65000
            statut: "En attente",
            dateCreation: 1738100000000
        }
    },

    // ========== MESSAGES (Messagerie interne) ==========
    messages: {
        msg_001: {
            id: "msg_001",
            expediteurId: "client_003",
            expediteurType: "client",
            destinataireId: "pers_003",
            destinataireType: "personnel",
            contenu: "Bonjour, quand pouvez-vous commencer ?",
            dateEnvoi: 1738076000000,
            statut: "Envoyé",
            bloque: false
        },
        msg_002: {
            id: "msg_002",
            expediteurId: "pers_003",
            expediteurType: "personnel",
            destinataireId: "client_003",
            destinataireType: "client",
            contenu: "Bonjour, je peux commencer dès lundi prochain.",
            dateEnvoi: 1738077000000,
            statut: "Envoyé",
            bloque: false
        },
        msg_003: {
            id: "msg_003",
            expediteurId: "pers_006",
            expediteurType: "personnel",
            destinataireId: "client_002",
            destinataireType: "client",
            contenu: "Mon numéro WhatsApp est 07 13 01 23 45",
            dateEnvoi: 1738078000000,
            statut: "Bloqué",
            bloque: true,
            raisonBlocage: "Tentative de partage de numéro"
        }
    },

    // ========== LITIGES ==========
    litiges: {
        lit_001: {
            id: "lit_001",
            missionId: "miss_001",
            clientId: "client_003",
            personnelId: "pers_003",
            motif: "Retards répétés",
            description: "Le personnel arrive systématiquement avec 30 minutes de retard",
            statut: "Ouvert",
            dateOuverture: 1738110000000,
            messages: []
        }
    },

    // ========== LOGS D'AUDIT ==========
    logs: {
        log_001: {
            id: "log_001",
            adminId: "admin_001",
            action: "Validation profil",
            cible: "pers_002",
            details: "Profil Seydou Bamba approuvé",
            date: 1738070000000
        },
        log_002: {
            id: "log_002",
            adminId: "admin_001",
            action: "Blocage message",
            cible: "msg_003",
            details: "Message bloqué - tentative partage numéro",
            date: 1738078000000
        },
        log_003: {
            id: "log_003",
            adminId: "admin_001",
            action: "Suspension compte",
            cible: "pers_006",
            details: "Compte Fatoumata Diallo suspendu",
            date: 1738079000000
        }
    },

    // ========== PARAMÈTRES SYSTÈME ==========
    parametres: {
        logo: "logo_ivoire_domicile.png",
        whatsappOfficiel: "+225 07 00 00 00 00",
        villes: ["Abidjan", "Yamoussoukro", "Bouaké", "Daloa", "San-Pédro"],
        postes: {
            maison: [
                "Femme de ménage",
                "Homme de ménage",
                "Agent d'entretien",
                "Lingère",
                "Blanchisseur(se)",
                "Nettoyeur spécialisé",
                "Agent de désinfection"
            ],
            commerce: [
                "Vendeuse de magasin",
                "Vendeur de magasin",
                "Serveuse de bar",
                "Serveur de bar",
                "Caissier(ère)",
                "Responsable de point de vente"
            ]
        }
    },

    // ========== STATISTIQUES ==========
    stats: {
        totalClients: 3,
        totalPersonnel: 6,
        personnelEnAttente: 1,
        personnelApprouve: 4,
        personnelSuspendu: 1,
        demandesNouvelles: 1,
        demandesEnCours: 1,
        demandesConfirmees: 1,
        missionsActives: 1,
        litigesOuverts: 1,
        paiementsEnAttente: 1,
        messagesBoques: 1,
        revenuMois: 15000 // pay_001 + pay_002
    }
};

// Export global
window.DATABASE = DATABASE;
console.log('✅ Base de données IVOIRE DOMICILE chargée');
