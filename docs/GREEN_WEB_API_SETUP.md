# Utilisation de l'API Green Web Foundation

## API Publique Gratuite

Cette application utilise l'**API publique gratuite** de Green Web Foundation qui **ne nécessite pas de clé API**. 

L'API publique est parfaitement adaptée pour vérifier si un site web est hébergé sur une infrastructure verte.

## Comment ça fonctionne

1. L'application extrait automatiquement le domaine de l'URL
2. Elle interroge l'API publique de Green Web Foundation
3. L'API retourne si l'hébergement est vert ou non
4. Les résultats sont affichés et mis en cache

## Endpoints Utilisés

### API v2 (Recommandée)
```
GET https://api.thegreenwebfoundation.org/v2/greencheck/{domain}
```

### API v1 (Fallback)
```
GET https://api.thegreenwebfoundation.org/greencheck/{domain}
```

## Format de Réponse

```json
{
  "url": "example.com",
  "hosted_by": "Nom de l'hébergeur",
  "green": true,
  "hosted_by_website": "https://example.com",
  "partner": "Green Web Foundation Partner",
  "modified": "2024-01-01T00:00:00Z"
}
```

## Avantages de l'API Publique

- ✅ **Gratuite** - Pas besoin de compte ou de clé API
- ✅ **Simple** - Fonctionne immédiatement
- ✅ **Fiable** - Mise à jour régulière de la base de données
- ✅ **Suffisante** - Parfaite pour la vérification d'hébergement vert

## Limitations

- Limite de taux : Environ 60 requêtes/minute
- Pas d'accès aux données historiques avancées
- Pas de vérification en masse

Pour des besoins plus avancés, vous pouvez consulter la documentation officielle :
https://www.thegreenwebfoundation.org/tools/api/

## Utilisation dans l'Application

La vérification se fait automatiquement :
1. Au chargement de la page
2. En cliquant sur le bouton "Vérifier"
3. Les résultats sont mis en cache pour améliorer les performances

