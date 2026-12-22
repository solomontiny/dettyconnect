export type TranslationKey =
  | "nav.events"
  | "nav.discover"
  | "nav.nearYou"
  | "nav.hostEvent"
  | "nav.search"
  | "nav.searchPlaceholder"
  | "nav.signIn"
  | "nav.getStarted"
  | "nav.myTickets"
  | "nav.organizer"
  | "nav.admin"
  | "nav.signOut"
  | "nav.account"
  | "nav.settings"
  | "hero.title"
  | "hero.subtitle"
  | "hero.cta"
  | "hero.secondaryCta"
  | "footer.explore"
  | "footer.allEvents"
  | "footer.nearYou"
  | "footer.featured"
  | "footer.lagosMoves"
  | "footer.concerts"
  | "footer.forOrganizers"
  | "footer.hostEvent"
  | "footer.organizerDashboard"
  | "footer.checkinApp"
  | "footer.account"
  | "footer.signIn"
  | "footer.createAccount"
  | "footer.myTickets"
  | "footer.adminPortal"
  | "footer.rights"
  | "footer.location"
  | "footer.terms"
  | "footer.privacy"
  | "footer.contact"
  | "auth.welcomeBack"
  | "auth.signInToAccess"
  | "auth.email"
  | "auth.password"
  | "auth.forgotPassword"
  | "auth.dontHaveAccount"
  | "auth.createAccount"
  | "auth.creatingAccount"
  | "auth.getStarted"
  | "auth.joinDettyconnect"
  | "auth.fullName"
  | "auth.alreadyHaveAccount"
  | "auth.signIn"
  | "auth.signingIn"
  | "auth.orContinueWith"
  | "auth.googleNotEnabled"
  | "account.title"
  | "account.subtitle"
  | "account.myTickets"
  | "account.upcomingEvents"
  | "account.pastEvents"
  | "account.orderHistory"
  | "account.noTicketsYet"
  | "account.startExploring"
  | "account.browseEvents"
  | "account.noOrdersYet"
  | "account.purchaseHistory"
  | "account.editProfile"
  | "account.profile"
  | "account.tickets"
  | "account.orders"
  | "account.organizerDashboard"
  | "account.adminDashboard"
  | "discover.title"
  | "discover.subtitle"
  | "discover.filters"
  | "discover.categories"
  | "discover.cities"
  | "discover.featured"
  | "discover.allEvents"
  | "discover.noEventsFound"
  | "discover.clearFilters"
  | "nearYou.title"
  | "nearYou.subtitle"
  | "nearYou.useLocation"
  | "nearYou.allowLocation"
  | "nearYou.eventsNearYou"
  | "nearYou.noEventsFound"
  | "event.free"
  | "event.startsAt"
  | "event.venue"
  | "event.category"
  | "event.getTickets"
  | "event.soldOut"
  | "event.details"
  | "checkout.title"
  | "checkout.subtitle"
  | "checkout.ticketType"
  | "checkout.quantity"
  | "checkout.price"
  | "checkout.subtotal"
  | "checkout.fees"
  | "checkout.total"
  | "checkout.email"
  | "checkout.payNow"
  | "checkout.processing"
  | "checkout.success"
  | "checkout.failed"
  | "admin.title"
  | "admin.subtitle"
  | "admin.overview"
  | "admin.users"
  | "admin.events"
  | "admin.orders"
  | "admin.tickets"
  | "admin.totalUsers"
  | "admin.totalEvents"
  | "admin.totalOrders"
  | "admin.totalRevenue"
  | "admin.quickActions"
  | "admin.manageEvents"
  | "admin.browseEvents"
  | "admin.viewAccount"
  | "admin.userManagement"
  | "admin.searchUsers"
  | "admin.allRoles"
  | "admin.eventModeration"
  | "admin.searchEvents"
  | "admin.allStatuses"
  | "admin.createEvent"
  | "admin.orderManagement"
  | "admin.ticketManagement"
  | "admin.totalTickets"
  | "admin.validTickets"
  | "admin.checkedIn"
  | "admin.revenue"
  | "admin.searchTickets"
  | "admin.allEvents"
  | "settings.title"
  | "settings.subtitle"
  | "settings.country"
  | "settings.language"
  | "settings.currency"
  | "settings.selectCountry"
  | "settings.selectLanguage"
  | "settings.selectCurrency"
  | "settings.save"
  | "settings.saved"
  | "common.loading"
  | "common.error"
  | "common.retry"
  | "common.cancel"
  | "common.save"
  | "common.delete"
  | "common.edit"
  | "common.view"
  | "common.close"
  | "common.back"
  | "common.next"
  | "common.previous"
  | "common.confirm"
  | "common.yes"
  | "common.no"
  | "roles.customer"
  | "roles.organizer"
  | "roles.admin"
  | "roles.staff"
  | "status.draft"
  | "status.pending"
  | "status.published"
  | "status.cancelled"
  | "status.rejected"
  | "status.paid"
  | "status.failed"
  | "status.expired"
  | "status.refunded"
  | "status.valid"
  | "status.used"
  | "status.pendingPayment"
  | "tickets.valid"
  | "tickets.used"
  | "tickets.cancelled"
  | "tickets.pendingPayment"
  | "notifications.welcomeBack"
  | "notifications.signInFailed"
  | "notifications.signUpFailed"
  | "notifications.accountCreated"
  | "notifications.emailSent"
  | "notifications.profileUpdated"
  | "notifications.eventCreated"
  | "notifications.eventUpdated"
  | "notifications.roleUpdated"
  | "notifications.statusUpdated"
  | "notifications.uploadSuccess"
  | "notifications.uploadFailed";

export type TranslationsRecord = {
  en: Record<TranslationKey, string>;
  fr: Record<TranslationKey, string>;
};

export const translations: TranslationsRecord = {
  en: {
    "nav.events": "Events",
    "nav.discover": "Discover",
    "nav.nearYou": "Near You",
    "nav.hostEvent": "Host an Event",
    "nav.search": "Search",
    "nav.searchPlaceholder": "Search events, venues...",
    "nav.signIn": "Sign in",
    "nav.getStarted": "Get Started",
    "nav.myTickets": "My Tickets",
    "nav.organizer": "Organizer",
    "nav.admin": "Admin",
    "nav.signOut": "Sign out",
    "nav.account": "Account",
    "nav.settings": "Settings",
    "hero.title": "Lagos, What's the Move?",
    "hero.subtitle":
      "Discover and book the best events in Lagos. From concerts to conferences, find your next move.",
    "hero.cta": "Explore Events",
    "hero.secondaryCta": "Host an Event",
    "footer.explore": "Explore",
    "footer.allEvents": "All Events",
    "footer.nearYou": "Near You",
    "footer.featured": "Featured Events",
    "footer.lagosMoves": "Lagos Moves",
    "footer.concerts": "Concerts & Music",
    "footer.forOrganizers": "For Organizers",
    "footer.hostEvent": "Host an Event",
    "footer.organizerDashboard": "Organizer Dashboard",
    "footer.checkinApp": "Check-in App",
    "footer.account": "Account",
    "footer.signIn": "Sign In",
    "footer.createAccount": "Create Account",
    "footer.myTickets": "My Tickets",
    "footer.adminPortal": "Admin Portal",
    "footer.rights": "© {year} DETTYCONNECT. All rights reserved.",
    "footer.location": "Lagos, Nigeria",
    "footer.terms": "Terms",
    "footer.privacy": "Privacy",
    "footer.contact": "Contact",
    "auth.welcomeBack": "Welcome back",
    "auth.signInToAccess": "Sign in to access your QR tickets, saved events, and orders.",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.forgotPassword": "Forgot password?",
    "auth.dontHaveAccount": "Don't have an account?",
    "auth.createAccount": "Create account",
    "auth.creatingAccount": "Creating account...",
    "auth.getStarted": "Get Started",
    "auth.joinDettyconnect":
      "Join DETTYCONNECT to book Lagos events and keep your QR tickets in one place.",
    "auth.fullName": "Full Name",
    "auth.alreadyHaveAccount": "Already have an account?",
    "auth.signIn": "Sign in",
    "auth.signingIn": "Signing in...",
    "auth.orContinueWith": "Or continue with",
    "auth.googleNotEnabled":
      "Google sign-in is not enabled yet. Please sign in with email and password.",
    "account.title": "My Account",
    "account.subtitle": "Manage your tickets, orders, and profile",
    "account.myTickets": "My Tickets",
    "account.upcomingEvents": "Upcoming Events",
    "account.pastEvents": "Past Events",
    "account.orderHistory": "Order History",
    "account.noTicketsYet": "No tickets yet",
    "account.startExploring": "Start exploring events to get your first ticket!",
    "account.browseEvents": "Browse Events",
    "account.noOrdersYet": "No orders yet",
    "account.purchaseHistory": "Your purchase history will appear here.",
    "account.editProfile": "Edit Profile",
    "account.profile": "Profile",
    "account.tickets": "Tickets",
    "account.orders": "Orders",
    "account.organizerDashboard": "Organizer Dashboard",
    "account.adminDashboard": "Admin Dashboard",
    "account.welcomeBack": "Welcome back, {name}",
    "account.welcomeSubtitle": "Manage your tickets, orders, and profile",
    "account.name": "Full name",
    "account.saveName": "Save name",
    "discover.title": "Discover Events",
    "discover.subtitle": "Find your next unforgettable experience",
    "discover.filters": "Filters",
    "discover.categories": "Categories",
    "discover.cities": "Cities",
    "discover.featured": "Featured",
    "discover.allEvents": "All Events",
    "discover.noEventsFound": "No events found matching your criteria.",
    "discover.clearFilters": "Clear filters",
    "nearYou.title": "Near You",
    "nearYou.subtitle": "Events happening around your location",
    "nearYou.useLocation": "Use My Location",
    "nearYou.allowLocation": "Allow location access to find events near you",
    "nearYou.eventsNearYou": "Events Near You",
    "nearYou.noEventsFound": "No events found near you.",
    "event.free": "Free",
    "event.startsAt": "Starts at",
    "event.venue": "Venue",
    "event.category": "Category",
    "event.getTickets": "Get Tickets",
    "event.soldOut": "Sold Out",
    "event.details": "Details",
    "checkout.title": "Checkout",
    "checkout.subtitle": "Complete your purchase",
    "checkout.ticketType": "Ticket Type",
    "checkout.quantity": "Quantity",
    "checkout.price": "Price",
    "checkout.subtotal": "Subtotal",
    "checkout.fees": "Fees",
    "checkout.total": "Total",
    "checkout.email": "Email",
    "checkout.payNow": "Pay Now",
    "checkout.processing": "Processing...",
    "checkout.success": "Payment successful!",
    "checkout.failed": "Payment failed. Please try again.",
    "admin.title": "Admin Dashboard",
    "admin.subtitle": "Platform administration and moderation",
    "admin.overview": "Overview",
    "admin.users": "Users",
    "admin.events": "Events",
    "admin.orders": "Orders",
    "admin.tickets": "Tickets",
    "admin.totalUsers": "Total Users",
    "admin.totalEvents": "Total Events",
    "admin.totalOrders": "Total Orders",
    "admin.totalRevenue": "Total Revenue",
    "admin.quickActions": "Quick Actions",
    "admin.manageEvents": "Manage Events",
    "admin.browseEvents": "Browse Events",
    "admin.viewAccount": "View Account",
    "admin.userManagement": "User Management",
    "admin.searchUsers": "Search users...",
    "admin.allRoles": "All roles",
    "admin.eventModeration": "Event Moderation",
    "admin.searchEvents": "Search events...",
    "admin.allStatuses": "All statuses",
    "admin.createEvent": "Create Event",
    "admin.orderManagement": "Order Management",
    "admin.ticketManagement": "Ticket Management",
    "admin.totalTickets": "Total tickets",
    "admin.validTickets": "Valid",
    "admin.checkedIn": "Checked in",
    "admin.revenue": "Revenue",
    "admin.searchTickets": "Search tickets...",
    "admin.allEvents": "All events",
    "settings.title": "Settings",
    "settings.subtitle": "Manage your preferences",
    "settings.country": "Country",
    "settings.language": "Language",
    "settings.currency": "Currency",
    "settings.selectCountry": "Select country",
    "settings.selectLanguage": "Select language",
    "settings.selectCurrency": "Select currency",
    "settings.save": "Save",
    "settings.saved": "Saved",
    "common.loading": "Loading...",
    "common.error": "Error",
    "common.retry": "Retry",
    "common.cancel": "Cancel",
    "common.save": "Save",
    "common.delete": "Delete",
    "common.edit": "Edit",
    "common.view": "View",
    "common.close": "Close",
    "common.back": "Back",
    "common.next": "Next",
    "common.previous": "Previous",
    "common.confirm": "Confirm",
    "common.yes": "Yes",
    "common.no": "No",
    "roles.customer": "Customer",
    "roles.organizer": "Organizer",
    "roles.admin": "Admin",
    "roles.staff": "Staff",
    "status.draft": "Draft",
    "status.pending": "Pending",
    "status.published": "Published",
    "status.cancelled": "Cancelled",
    "status.rejected": "Rejected",
    "status.paid": "Paid",
    "status.failed": "Failed",
    "status.expired": "Expired",
    "status.refunded": "Refunded",
    "status.valid": "Valid",
    "status.used": "Checked in",
    "status.pendingPayment": "Pending Payment",
    "tickets.valid": "Valid",
    "tickets.used": "Used",
    "tickets.cancelled": "Cancelled",
    "tickets.pendingPayment": "Pending Payment",
    "notifications.welcomeBack": "Welcome back!",
    "notifications.signInFailed": "Sign in failed",
    "notifications.signUpFailed": "Sign up failed",
    "notifications.accountCreated": "Account created successfully",
    "notifications.emailSent": "Email sent",
    "notifications.profileUpdated": "Profile updated",
    "notifications.eventCreated": "Event created",
    "notifications.eventUpdated": "Event updated",
    "notifications.roleUpdated": "User role updated",
    "notifications.statusUpdated": "Status updated",
    "notifications.uploadSuccess": "Poster uploaded successfully",
    "notifications.uploadFailed": "Failed to upload poster",
  },
  fr: {
    "nav.events": "Événements",
    "nav.discover": "Découvrir",
    "nav.nearYou": "Près de chez vous",
    "nav.hostEvent": "Organiser un événement",
    "nav.search": "Rechercher",
    "nav.searchPlaceholder": "Rechercher des événements, lieux...",
    "nav.signIn": "Se connecter",
    "nav.getStarted": "Commencer",
    "nav.myTickets": "Mes billets",
    "nav.organizer": "Organisateur",
    "nav.admin": "Admin",
    "nav.signOut": "Se déconnecter",
    "nav.account": "Compte",
    "nav.settings": "Paramètres",
    "hero.title": "Lagos, quel est le programme ?",
    "hero.subtitle":
      "Découvrez et réservez les meilleurs événements à Lagos. Des concerts aux conférences, trouvez votre prochaine sortie.",
    "hero.cta": "Explorer les événements",
    "hero.secondaryCta": "Organiser un événement",
    "footer.explore": "Explorer",
    "footer.allEvents": "Tous les événements",
    "footer.nearYou": "Près de chez vous",
    "footer.featured": "Événements vedettes",
    "footer.lagosMoves": "Lagos bouge",
    "footer.concerts": "Concerts et musique",
    "footer.forOrganizers": "Pour les organisateurs",
    "footer.hostEvent": "Organiser un événement",
    "footer.organizerDashboard": "Tableau de bord organisateur",
    "footer.checkinApp": "Application d'enregistrement",
    "footer.account": "Compte",
    "footer.signIn": "Se connecter",
    "footer.createAccount": "Créer un compte",
    "footer.myTickets": "Mes billets",
    "footer.adminPortal": "Portail admin",
    "footer.rights": "© {year} DETTYCONNECT. Tous droits réservés.",
    "footer.location": "Lagos, Nigeria",
    "footer.terms": "Conditions",
    "footer.privacy": "Confidentialité",
    "footer.contact": "Contact",
    "auth.welcomeBack": "Bon retour",
    "auth.signInToAccess":
      "Connectez-vous pour accéder à vos billets QR, événements sauvegardés et commandes.",
    "auth.email": "E-mail",
    "auth.password": "Mot de passe",
    "auth.forgotPassword": "Mot de passe oublié ?",
    "auth.dontHaveAccount": "Pas encore de compte ?",
    "auth.createAccount": "Créer un compte",
    "auth.creatingAccount": "Création du compte...",
    "auth.getStarted": "Commencer",
    "auth.joinDettyconnect":
      "Rejoignez DETTYCONNECT pour réserver des événements à Lagos et garder vos billets QR au même endroit.",
    "auth.fullName": "Nom complet",
    "auth.alreadyHaveAccount": "Déjà un compte ?",
    "auth.signIn": "Se connecter",
    "auth.signingIn": "Connexion...",
    "auth.orContinueWith": "Ou continuer avec",
    "auth.googleNotEnabled":
      "La connexion Google n'est pas encore activée. Veuillez vous connecter avec votre e-mail et mot de passe.",
    "account.title": "Mon compte",
    "account.subtitle": "Gérez vos billets, commandes et profil",
    "account.myTickets": "Mes billets",
    "account.upcomingEvents": "Événements à venir",
    "account.pastEvents": "Événements passés",
    "account.orderHistory": "Historique des commandes",
    "account.noTicketsYet": "Aucun billet pour l'instant",
    "account.startExploring":
      "Commencez à explorer les événements pour obtenir votre premier billet !",
    "account.browseEvents": "Parcourir les événements",
    "account.noOrdersYet": "Aucune commande pour l'instant",
    "account.purchaseHistory": "Votre historique d'achats apparaîtra ici.",
    "account.editProfile": "Modifier le profil",
    "account.profile": "Profil",
    "account.tickets": "Billets",
    "account.orders": "Commandes",
    "account.organizerDashboard": "Tableau de bord organisateur",
    "account.adminDashboard": "Tableau de bord admin",
    "discover.title": "Découvrir les événements",
    "discover.subtitle": "Trouvez votre prochaine expérience inoubliable",
    "discover.filters": "Filtres",
    "discover.categories": "Catégories",
    "discover.cities": "Villes",
    "discover.featured": "Vedettes",
    "discover.allEvents": "Tous les événements",
    "discover.noEventsFound": "Aucun événement ne correspond à vos critères.",
    "discover.clearFilters": "Effacer les filtres",
    "nearYou.title": "Près de chez vous",
    "nearYou.subtitle": "Événements autour de votre position",
    "nearYou.useLocation": "Utiliser ma position",
    "nearYou.allowLocation":
      "Autorisez l'accès à la position pour trouver des événements près de chez vous",
    "nearYou.eventsNearYou": "Événements près de chez vous",
    "nearYou.noEventsFound": "Aucun événement trouvé près de chez vous.",
    "event.free": "Gratuit",
    "event.startsAt": "Commence à",
    "event.venue": "Lieu",
    "event.category": "Catégorie",
    "event.getTickets": "Obtenir des billets",
    "event.soldOut": "Complet",
    "event.details": "Détails",
    "checkout.title": "Paiement",
    "checkout.subtitle": "Finalisez votre achat",
    "checkout.ticketType": "Type de billet",
    "checkout.quantity": "Quantité",
    "checkout.price": "Prix",
    "checkout.subtotal": "Sous-total",
    "checkout.fees": "Frais",
    "checkout.total": "Total",
    "checkout.email": "E-mail",
    "checkout.payNow": "Payer maintenant",
    "checkout.processing": "Traitement...",
    "checkout.success": "Paiement réussi !",
    "checkout.failed": "Échec du paiement. Veuillez réessayer.",
    "admin.title": "Tableau de bord admin",
    "admin.subtitle": "Administration et modération de la plateforme",
    "admin.overview": "Vue d'ensemble",
    "admin.users": "Utilisateurs",
    "admin.events": "Événements",
    "admin.orders": "Commandes",
    "admin.tickets": "Billets",
    "admin.totalUsers": "Total utilisateurs",
    "admin.totalEvents": "Total événements",
    "admin.totalOrders": "Total commandes",
    "admin.totalRevenue": "Revenus totaux",
    "admin.quickActions": "Actions rapides",
    "admin.manageEvents": "Gérer les événements",
    "admin.browseEvents": "Parcourir les événements",
    "admin.viewAccount": "Voir le compte",
    "admin.userManagement": "Gestion des utilisateurs",
    "admin.searchUsers": "Rechercher des utilisateurs...",
    "admin.allRoles": "Tous les rôles",
    "admin.eventModeration": "Modération des événements",
    "admin.searchEvents": "Rechercher des événements...",
    "admin.allStatuses": "Tous les statuts",
    "admin.createEvent": "Créer un événement",
    "admin.orderManagement": "Gestion des commandes",
    "admin.ticketManagement": "Gestion des billets",
    "admin.totalTickets": "Total billets",
    "admin.validTickets": "Valides",
    "admin.checkedIn": "Enregistrés",
    "admin.revenue": "Revenus",
    "admin.searchTickets": "Rechercher des billets...",
    "admin.allEvents": "Tous les événements",
    "settings.title": "Paramètres",
    "settings.subtitle": "Gérez vos préférences",
    "settings.country": "Pays",
    "settings.language": "Langue",
    "settings.currency": "Devise",
    "settings.selectCountry": "Sélectionner un pays",
    "settings.selectLanguage": "Sélectionner une langue",
    "settings.selectCurrency": "Sélectionner une devise",
    "settings.save": "Enregistrer",
    "settings.saved": "Enregistré",
    "common.loading": "Chargement...",
    "common.error": "Erreur",
    "common.retry": "Réessayer",
    "common.cancel": "Annuler",
    "common.save": "Enregistrer",
    "common.delete": "Supprimer",
    "common.edit": "Modifier",
    "common.view": "Voir",
    "common.close": "Fermer",
    "common.back": "Retour",
    "common.next": "Suivant",
    "common.previous": "Précédent",
    "common.confirm": "Confirmer",
    "common.yes": "Oui",
    "common.no": "Non",
    "roles.customer": "Client",
    "roles.organizer": "Organisateur",
    "roles.admin": "Admin",
    "roles.staff": "Personnel",
    "status.draft": "Brouillon",
    "status.pending": "En attente",
    "status.published": "Publié",
    "status.cancelled": "Annulé",
    "status.rejected": "Rejeté",
    "status.paid": "Payé",
    "status.failed": "Échoué",
    "status.expired": "Expiré",
    "status.refunded": "Remboursé",
    "status.valid": "Valide",
    "status.used": "Utilisé",
    "status.pendingPayment": "Paiement en attente",
    "tickets.valid": "Valide",
    "tickets.used": "Utilisé",
    "tickets.cancelled": "Annulé",
    "tickets.pendingPayment": "Paiement en attente",
    "notifications.welcomeBack": "Bon retour !",
    "notifications.signInFailed": "Échec de la connexion",
    "notifications.signUpFailed": "Échec de l'inscription",
    "notifications.accountCreated": "Compte créé avec succès",
    "notifications.emailSent": "E-mail envoyé",
    "notifications.profileUpdated": "Profil mis à jour",
    "notifications.eventCreated": "Événement créé",
    "notifications.eventUpdated": "Événement mis à jour",
    "notifications.roleUpdated": "Rôle utilisateur mis à jour",
    "notifications.statusUpdated": "Statut mis à jour",
    "notifications.uploadSuccess": "Affiche téléchargée avec succès",
    "notifications.uploadFailed": "Échec du téléchargement de l'affiche",
  },
};

export function getTranslation(language: string, key: TranslationKey): string {
  const langTranslations = translations[language as keyof TranslationsRecord] || translations.en;
  return langTranslations[key] || translations.en[key] || key;
}

export function t(
  language: string,
  key: TranslationKey,
  params?: Record<string, string | number>,
): string {
  let translation = getTranslation(language, key);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      translation = translation.replace(new RegExp(`\\{${key}\\}`, "g"), String(value));
    });
  }
  return translation;
}
