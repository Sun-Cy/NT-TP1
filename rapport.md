# Rapport de projet — Déploiement d’un site web sur Azure

## Équipe
- Cedrik Caron  
- Mathys St-Jean-Rioux  
- Tommy Larivière  



## Adresse IP / Domaine / Lien
- **IP publique** : 4.172.244.50  
- **Domaine** : [pixelcraftshop.fun](https://pixelcraftshop.fun)  


## Environnement serveur (Azure)
- **Fournisseur** : Microsoft Azure  
- **Région** : Canada, Central
- **vCPU / RAM** : 1 vCPU, 1 Go RAM  
- **Système d’exploitation** : Debian 12 (bookworm)  
- **Stockage** : Standard HDD 30 Go
- **Mises à jour** : le système a été mis à jour après le déploiement.  


## Nom de domaine et DNS
- **Registrar** : OVHCloud
- **DNS configurés** :  
  - Enregistrement **A** : pixelcraftshop.fun → 4.172.244.50  


## Service web
- **Serveur** : Apache HTTP Server  
- **Configuration** :  
  - Installation effectuée avec les paramètres par défaut de Debian.  
  - Le site a été déployé dans le répertoire prévu par Apache.  
  - Les hôtes virtuels par défaut ont été utilisés.  


## Sécurité — SSL / HTTPS
- **Certificats SSL** : installation de Let’s Encrypt avec configuration automatique.  
- **Redirection HTTP → HTTPS** : activée afin que toutes les connexions passent en mode sécurisé.  
- **Renouvellement** : prévu automatiquement par le système.  


## Tâche au choix — Fail2ban (IPS)
- **Installation** : Fail2ban a été installé avec les paramètres par défaut.  
- **Fonctionnement** : un test a été effectué en se connectant plusieurs fois avec un mauvais mot de passe.  
- **Résultat** : l’adresse IP fautive a bien été bannie après 3 essais.  


## Estimation des coûts Azure (mensuel) 

| Ressource              | Estimé $/mois | Commentaire |
|-------------------------|---------------|-------------|
| Compute (VM)           | 0.22 $         | Taille SKU |
| Stockage disque OS     | 0.10 $         | Standard/Premium HDD/SSD |
| IP publique            | 0.13 $         | Statique |
| Réseau sortant         | 0.01 $         | Dépend du trafic |
| **Total estimé**       | 5.64 $         |             |


## Avis critique
### Azure
- Points forts : intégration complète, images OS récentes, flexibilité des règles réseau.  
- Points faibles : interface complexe, tarification peu compétitive pour les petites machines virtuelles, configuration plus lourde que d’autres fournisseurs.  

### Apache + Let’s Encrypt
- Installation et configuration rapides avec les paramètres par défaut.  
- Certificats SSL fonctionnels et renouvellement automatique.  
- Redirection HTTPS simple et efficace.  

### Fail2ban
- Protection efficace contre les attaques par force brute sur SSH.  
- Installation facile et résultats confirmés lors des tests.  

### Développement web
- Technologies utilisées : HTML, CSS, JavaScript.  
- Responsive design fonctionnel.  
