import type { Variable, Platform } from '@/types';
import { v4 as uuidv4 } from 'uuid';

// Variables communes à toutes les plateformes
const commonVariables: Variable[] = [
  {
    id: uuidv4(),
    name: 'Nom du client',
    key: '{{customer_name}}',
    defaultValue: 'John Doe',
    description: 'Nom complet du client',
    platform: 'all',
  },
  {
    id: uuidv4(),
    name: 'Email du client',
    key: '{{customer_email}}',
    defaultValue: 'john@example.com',
    description: 'Adresse email du client',
    platform: 'all',
  },
  {
    id: uuidv4(),
    name: 'Prénom du client',
    key: '{{customer_firstname}}',
    defaultValue: 'John',
    description: 'Prénom du client',
    platform: 'all',
  },
  {
    id: uuidv4(),
    name: 'Nom de la boutique',
    key: '{{store_name}}',
    defaultValue: 'Ma Boutique',
    description: 'Nom de la boutique/site',
    platform: 'all',
  },
  {
    id: uuidv4(),
    name: 'URL de la boutique',
    key: '{{store_url}}',
    defaultValue: 'https://example.com',
    description: 'URL du site',
    platform: 'all',
  },
  {
    id: uuidv4(),
    name: 'Année en cours',
    key: '{{current_year}}',
    defaultValue: new Date().getFullYear().toString(),
    description: 'Année actuelle',
    platform: 'all',
  },
];

// Variables spécifiques WordPress
const wordpressVariables: Variable[] = [
  ...commonVariables.map(v => ({ ...v, id: uuidv4() })),
  {
    id: uuidv4(),
    name: 'Nom du site WordPress',
    key: '{{wp_site_name}}',
    defaultValue: 'Mon Site WordPress',
    description: 'Nom du site WordPress',
    platform: 'wordpress' as Platform,
  },
  {
    id: uuidv4(),
    name: 'URL Admin WordPress',
    key: '{{wp_admin_url}}',
    defaultValue: 'https://example.com/wp-admin',
    description: 'URL de l\'admin WordPress',
    platform: 'wordpress' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Nom utilisateur WP',
    key: '{{wp_username}}',
    defaultValue: 'admin',
    description: 'Nom d\'utilisateur WordPress',
    platform: 'wordpress' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Lien de réinitialisation',
    key: '{{wp_reset_link}}',
    defaultValue: 'https://example.com/reset',
    description: 'Lien de réinitialisation de mot de passe',
    platform: 'wordpress' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Numéro de commande WC',
    key: '{{wc_order_number}}',
    defaultValue: '#12345',
    description: 'Numéro de commande WooCommerce',
    platform: 'wordpress' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Total commande WC',
    key: '{{wc_order_total}}',
    defaultValue: '99.99€',
    description: 'Total de la commande WooCommerce',
    platform: 'wordpress' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Date commande WC',
    key: '{{wc_order_date}}',
    defaultValue: '01/01/2024',
    description: 'Date de la commande',
    platform: 'wordpress' as Platform,
  },
];

// Variables spécifiques Magento 2
const magento2Variables: Variable[] = [
  ...commonVariables.map(v => ({ ...v, id: uuidv4() })),
  {
    id: uuidv4(),
    name: 'Numéro de commande',
    key: '{{var order.increment_id}}',
    defaultValue: '000000123',
    description: 'Numéro de commande Magento',
    platform: 'magento2' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Total commande',
    key: '{{var order.grand_total}}',
    defaultValue: '149.99',
    description: 'Total de la commande',
    platform: 'magento2' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Date de commande',
    key: '{{var order.created_at}}',
    defaultValue: '2024-01-15',
    description: 'Date de création de la commande',
    platform: 'magento2' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Nom du store',
    key: '{{var store.frontend_name}}',
    defaultValue: 'Ma Boutique Magento',
    description: 'Nom du store Magento',
    platform: 'magento2' as Platform,
  },
  {
    id: uuidv4(),
    name: 'URL du store',
    key: '{{store url=""}}',
    defaultValue: 'https://magento.example.com',
    description: 'URL de base du store',
    platform: 'magento2' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Adresse de livraison',
    key: '{{var order.shipping_address.format("html")}}',
    defaultValue: '123 Rue Example<br>75001 Paris',
    description: 'Adresse de livraison formatée',
    platform: 'magento2' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Adresse de facturation',
    key: '{{var order.billing_address.format("html")}}',
    defaultValue: '123 Rue Example<br>75001 Paris',
    description: 'Adresse de facturation formatée',
    platform: 'magento2' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Méthode de paiement',
    key: '{{var payment_html}}',
    defaultValue: 'Carte de crédit',
    description: 'Méthode de paiement utilisée',
    platform: 'magento2' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Méthode de livraison',
    key: '{{var order.shipping_description}}',
    defaultValue: 'Livraison standard',
    description: 'Méthode de livraison',
    platform: 'magento2' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Items de commande',
    key: '{{layout handle="sales_email_order_items" order=$order area="frontend"}}',
    defaultValue: '[Items de commande]',
    description: 'Liste des articles commandés',
    platform: 'magento2' as Platform,
  },
];

// Variables spécifiques Next.js
const nextjsVariables: Variable[] = [
  ...commonVariables.map(v => ({ ...v, id: uuidv4() })),
  {
    id: uuidv4(),
    name: 'URL de vérification',
    key: '{{verification_url}}',
    defaultValue: 'https://app.example.com/verify?token=xxx',
    description: 'URL de vérification d\'email',
    platform: 'nextjs' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Token de réinitialisation',
    key: '{{reset_token}}',
    defaultValue: 'abc123xyz',
    description: 'Token de réinitialisation de mot de passe',
    platform: 'nextjs' as Platform,
  },
  {
    id: uuidv4(),
    name: 'URL de réinitialisation',
    key: '{{reset_url}}',
    defaultValue: 'https://app.example.com/reset-password?token=xxx',
    description: 'URL de réinitialisation de mot de passe',
    platform: 'nextjs' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Nom de l\'application',
    key: '{{app_name}}',
    defaultValue: 'Mon Application',
    description: 'Nom de l\'application Next.js',
    platform: 'nextjs' as Platform,
  },
  {
    id: uuidv4(),
    name: 'URL de l\'application',
    key: '{{app_url}}',
    defaultValue: 'https://app.example.com',
    description: 'URL de base de l\'application',
    platform: 'nextjs' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Lien de connexion',
    key: '{{login_url}}',
    defaultValue: 'https://app.example.com/login',
    description: 'URL de la page de connexion',
    platform: 'nextjs' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Lien Dashboard',
    key: '{{dashboard_url}}',
    defaultValue: 'https://app.example.com/dashboard',
    description: 'URL du tableau de bord',
    platform: 'nextjs' as Platform,
  },
  {
    id: uuidv4(),
    name: 'Date d\'expiration',
    key: '{{expiry_date}}',
    defaultValue: '2024-12-31',
    description: 'Date d\'expiration du token/lien',
    platform: 'nextjs' as Platform,
  },
  {
    id: uuidv4(),
    name: 'ID utilisateur',
    key: '{{user_id}}',
    defaultValue: 'usr_123456',
    description: 'Identifiant unique de l\'utilisateur',
    platform: 'nextjs' as Platform,
  },
];

export const platformVariables: Record<Platform, Variable[]> = {
  wordpress: wordpressVariables,
  magento2: magento2Variables,
  nextjs: nextjsVariables,
};

export function getVariablesForPlatform(platform: Platform): Variable[] {
  return platformVariables[platform] || [];
}

export function replaceVariables(content: string, variables: Variable[]): string {
  let result = content;
  variables.forEach(variable => {
    result = result.replace(new RegExp(escapeRegExp(variable.key), 'g'), variable.defaultValue);
  });
  return result;
}

function escapeRegExp(string: string): string {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
