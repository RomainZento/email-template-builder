import type { EmailBlock, Platform, EmailType } from '@/types';
import { v4 as uuidv4 } from 'uuid';

interface TemplatePreset {
  id: string;
  name: string;
  description: string;
  platform: Platform;
  emailType: EmailType;
  subject: string;
  preheader?: string;
  blocks: EmailBlock[];
}

// Templates WordPress
const wordpressOrderConfirmation: TemplatePreset = {
  id: 'wp-order-confirmation',
  name: 'Confirmation de commande WooCommerce',
  description: 'Email de confirmation après une commande WooCommerce',
  platform: 'wordpress',
  emailType: 'transactional',
  subject: 'Merci pour votre commande {{wc_order_number}}',
  preheader: 'Votre commande a été reçue et est en cours de traitement',
  blocks: [
    {
      id: uuidv4(),
      type: 'header',
      content: {
        logoUrl: '',
        logoAlt: 'Logo',
        title: 'Merci pour votre commande!',
        subtitle: 'Commande {{wc_order_number}}',
      },
      style: { padding: '30px 20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Bonjour {{customer_firstname}},\n\nNous avons bien reçu votre commande et elle est en cours de préparation.',
        variant: 'paragraph',
      },
      style: { padding: '20px' },
    },
    {
      id: uuidv4(),
      type: 'divider',
      content: { style: 'solid', color: '#e5e5e5', width: '1px' },
      style: { padding: '10px 20px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Détails de votre commande',
        variant: 'heading2',
      },
      style: { padding: '20px 20px 10px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Date: {{wc_order_date}}\nTotal: {{wc_order_total}}',
        variant: 'paragraph',
      },
      style: { padding: '10px 20px' },
    },
    {
      id: uuidv4(),
      type: 'button',
      content: {
        text: 'Voir ma commande',
        href: '{{store_url}}/my-account/orders',
        variant: 'primary',
      },
      style: { padding: '20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'footer',
      content: {
        companyName: '{{store_name}}',
        address: 'Votre adresse ici',
        unsubscribeText: 'Se désabonner',
        unsubscribeUrl: '#',
        copyright: '© {{current_year}} Tous droits réservés',
      },
      style: { padding: '30px 20px', backgroundColor: '#f5f5f5' },
    },
  ],
};

const wordpressPasswordReset: TemplatePreset = {
  id: 'wp-password-reset',
  name: 'Réinitialisation mot de passe WordPress',
  description: 'Email pour réinitialiser le mot de passe',
  platform: 'wordpress',
  emailType: 'transactional',
  subject: 'Réinitialisation de votre mot de passe',
  blocks: [
    {
      id: uuidv4(),
      type: 'header',
      content: {
        title: 'Réinitialisation de mot de passe',
        subtitle: '{{wp_site_name}}',
      },
      style: { padding: '30px 20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Bonjour {{wp_username}},\n\nVous avez demandé à réinitialiser votre mot de passe. Cliquez sur le bouton ci-dessous pour continuer.',
        variant: 'paragraph',
      },
      style: { padding: '20px' },
    },
    {
      id: uuidv4(),
      type: 'button',
      content: {
        text: 'Réinitialiser mon mot de passe',
        href: '{{wp_reset_link}}',
        variant: 'primary',
      },
      style: { padding: '20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Si vous n\'avez pas fait cette demande, ignorez simplement cet email.',
        variant: 'paragraph',
      },
      style: { padding: '20px', color: '#666' },
    },
    {
      id: uuidv4(),
      type: 'footer',
      content: {
        companyName: '{{wp_site_name}}',
        copyright: '© {{current_year}}',
      },
      style: { padding: '20px', backgroundColor: '#f5f5f5' },
    },
  ],
};

// Templates Magento 2
const magentoOrderConfirmation: TemplatePreset = {
  id: 'mg-order-confirmation',
  name: 'Confirmation de commande Magento',
  description: 'Email de confirmation de commande Magento 2',
  platform: 'magento2',
  emailType: 'transactional',
  subject: 'Votre commande {{var order.increment_id}}',
  preheader: 'Merci pour votre commande',
  blocks: [
    {
      id: uuidv4(),
      type: 'header',
      content: {
        title: 'Confirmation de commande',
        subtitle: 'Commande #{{var order.increment_id}}',
      },
      style: { padding: '30px 20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Bonjour {{customer_firstname}},\n\nMerci d\'avoir passé commande chez {{var store.frontend_name}}. Voici le récapitulatif de votre commande.',
        variant: 'paragraph',
      },
      style: { padding: '20px' },
    },
    {
      id: uuidv4(),
      type: 'divider',
      content: { style: 'solid' },
      style: { padding: '10px 20px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Informations de commande',
        variant: 'heading2',
      },
      style: { padding: '20px 20px 10px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Date: {{var order.created_at}}\nMéthode de paiement: {{var payment_html}}\nMéthode de livraison: {{var order.shipping_description}}\n\nTotal: {{var order.grand_total}}',
        variant: 'paragraph',
      },
      style: { padding: '10px 20px' },
    },
    {
      id: uuidv4(),
      type: 'button',
      content: {
        text: 'Suivre ma commande',
        href: '{{store url="sales/order/view" _query_order_id=$order.entity_id}}',
        variant: 'primary',
      },
      style: { padding: '20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'footer',
      content: {
        companyName: '{{var store.frontend_name}}',
        copyright: '© {{current_year}} Tous droits réservés',
      },
      style: { padding: '20px', backgroundColor: '#f5f5f5' },
    },
  ],
};

const magentoShipment: TemplatePreset = {
  id: 'mg-shipment',
  name: 'Notification d\'expédition Magento',
  description: 'Email d\'expédition de commande',
  platform: 'magento2',
  emailType: 'transactional',
  subject: 'Votre commande {{var order.increment_id}} a été expédiée',
  blocks: [
    {
      id: uuidv4(),
      type: 'hero',
      content: {
        title: 'Votre commande est en route!',
        subtitle: 'Commande #{{var order.increment_id}}',
        backgroundColor: '#059669',
      },
      style: { padding: '40px 20px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Bonjour {{customer_firstname}},\n\nBonne nouvelle! Votre commande a été expédiée et est en route vers vous. Vous pouvez suivre votre colis avec les informations ci-dessous.',
        variant: 'paragraph',
      },
      style: { padding: '20px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Adresse de livraison',
        variant: 'heading3',
      },
      style: { padding: '20px 20px 5px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: '{{var order.shipping_address.format("html")}}',
        variant: 'paragraph',
      },
      style: { padding: '5px 20px' },
    },
    {
      id: uuidv4(),
      type: 'button',
      content: {
        text: 'Suivre mon colis',
        href: '#tracking',
        variant: 'primary',
      },
      style: { padding: '20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'footer',
      content: {
        companyName: '{{var store.frontend_name}}',
        copyright: '© {{current_year}}',
      },
      style: { padding: '20px', backgroundColor: '#f5f5f5' },
    },
  ],
};

// Templates Next.js
const nextjsWelcome: TemplatePreset = {
  id: 'njs-welcome',
  name: 'Email de bienvenue Next.js',
  description: 'Email de bienvenue pour les nouvelles inscriptions',
  platform: 'nextjs',
  emailType: 'transactional',
  subject: 'Bienvenue sur {{app_name}}!',
  preheader: 'Votre compte a été créé avec succès',
  blocks: [
    {
      id: uuidv4(),
      type: 'hero',
      content: {
        title: 'Bienvenue sur {{app_name}}!',
        subtitle: 'Votre compte a été créé avec succès',
        backgroundColor: '#3B82F6',
        buttonText: 'Commencer',
        buttonUrl: '{{dashboard_url}}',
      },
      style: { padding: '40px 20px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Bonjour {{customer_firstname}},\n\nMerci de vous être inscrit sur {{app_name}}. Nous sommes ravis de vous compter parmi nous!',
        variant: 'paragraph',
      },
      style: { padding: '20px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Pour commencer:',
        variant: 'heading3',
      },
      style: { padding: '20px 20px 10px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: '1. Complétez votre profil\n2. Explorez les fonctionnalités\n3. Invitez vos collègues',
        variant: 'paragraph',
      },
      style: { padding: '10px 20px 20px' },
    },
    {
      id: uuidv4(),
      type: 'button',
      content: {
        text: 'Accéder à mon compte',
        href: '{{dashboard_url}}',
        variant: 'primary',
      },
      style: { padding: '20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'social',
      content: {
        networks: [
          { name: 'Twitter', url: '#' },
          { name: 'LinkedIn', url: '#' },
          { name: 'GitHub', url: '#' },
        ],
      },
      style: { padding: '20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'footer',
      content: {
        companyName: '{{app_name}}',
        unsubscribeText: 'Gérer mes notifications',
        unsubscribeUrl: '{{app_url}}/settings/notifications',
        copyright: '© {{current_year}} {{app_name}}',
      },
      style: { padding: '20px', backgroundColor: '#f5f5f5' },
    },
  ],
};

const nextjsVerification: TemplatePreset = {
  id: 'njs-verification',
  name: 'Vérification d\'email Next.js',
  description: 'Email de vérification d\'adresse email',
  platform: 'nextjs',
  emailType: 'transactional',
  subject: 'Vérifiez votre adresse email',
  blocks: [
    {
      id: uuidv4(),
      type: 'header',
      content: {
        title: 'Vérifiez votre email',
        subtitle: '{{app_name}}',
      },
      style: { padding: '30px 20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Bonjour {{customer_firstname}},\n\nMerci de vous être inscrit! Pour activer votre compte, veuillez cliquer sur le bouton ci-dessous pour vérifier votre adresse email.',
        variant: 'paragraph',
      },
      style: { padding: '20px' },
    },
    {
      id: uuidv4(),
      type: 'button',
      content: {
        text: 'Vérifier mon email',
        href: '{{verification_url}}',
        variant: 'primary',
      },
      style: { padding: '30px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Ce lien expirera le {{expiry_date}}. Si vous n\'avez pas créé de compte, vous pouvez ignorer cet email.',
        variant: 'paragraph',
      },
      style: { padding: '20px', color: '#666' },
    },
    {
      id: uuidv4(),
      type: 'footer',
      content: {
        companyName: '{{app_name}}',
        copyright: '© {{current_year}}',
      },
      style: { padding: '20px', backgroundColor: '#f5f5f5' },
    },
  ],
};

const nextjsPasswordReset: TemplatePreset = {
  id: 'njs-password-reset',
  name: 'Reset mot de passe Next.js',
  description: 'Email de réinitialisation de mot de passe',
  platform: 'nextjs',
  emailType: 'transactional',
  subject: 'Réinitialisez votre mot de passe',
  blocks: [
    {
      id: uuidv4(),
      type: 'header',
      content: {
        title: 'Mot de passe oublié?',
        subtitle: 'Pas de problème, on vous aide.',
      },
      style: { padding: '30px 20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Bonjour {{customer_firstname}},\n\nVous avez demandé à réinitialiser votre mot de passe pour {{app_name}}. Cliquez sur le bouton ci-dessous pour créer un nouveau mot de passe.',
        variant: 'paragraph',
      },
      style: { padding: '20px' },
    },
    {
      id: uuidv4(),
      type: 'button',
      content: {
        text: 'Réinitialiser mon mot de passe',
        href: '{{reset_url}}',
        variant: 'primary',
      },
      style: { padding: '30px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Ce lien expirera dans 24 heures. Si vous n\'avez pas demandé de réinitialisation de mot de passe, ignorez cet email.',
        variant: 'paragraph',
      },
      style: { padding: '20px', color: '#666' },
    },
    {
      id: uuidv4(),
      type: 'footer',
      content: {
        companyName: '{{app_name}}',
        address: '{{app_url}}',
        copyright: '© {{current_year}}',
      },
      style: { padding: '20px', backgroundColor: '#f5f5f5' },
    },
  ],
};

// Newsletter template (works for all platforms)
const marketingNewsletter: TemplatePreset = {
  id: 'marketing-newsletter',
  name: 'Newsletter Marketing',
  description: 'Template de newsletter promotionnelle',
  platform: 'nextjs',
  emailType: 'marketing',
  subject: 'Les dernières nouveautés de {{store_name}}',
  preheader: 'Découvrez nos offres exclusives',
  blocks: [
    {
      id: uuidv4(),
      type: 'hero',
      content: {
        title: 'Nos dernières nouveautés',
        subtitle: 'Découvrez les produits de la semaine',
        backgroundColor: '#8B5CF6',
        buttonText: 'Voir la boutique',
        buttonUrl: '{{store_url}}',
      },
      style: { padding: '50px 20px' },
    },
    {
      id: uuidv4(),
      type: 'text',
      content: {
        text: 'Bonjour {{customer_firstname}},\n\nVoici une sélection de nos meilleurs produits rien que pour vous.',
        variant: 'paragraph',
      },
      style: { padding: '30px 20px 20px' },
    },
    {
      id: uuidv4(),
      type: 'product',
      content: {
        name: 'Produit vedette',
        price: '49.99€',
        imageUrl: 'https://via.placeholder.com/200x200',
        description: 'La description de votre produit vedette',
        buttonText: 'Acheter maintenant',
        buttonUrl: '#',
      },
      style: { padding: '20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'divider',
      content: { style: 'solid' },
      style: { padding: '20px' },
    },
    {
      id: uuidv4(),
      type: 'button',
      content: {
        text: 'Voir tous les produits',
        href: '{{store_url}}/products',
        variant: 'secondary',
      },
      style: { padding: '20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'social',
      content: {
        networks: [
          { name: 'Facebook', url: '#' },
          { name: 'Instagram', url: '#' },
          { name: 'Twitter', url: '#' },
        ],
      },
      style: { padding: '20px', textAlign: 'center' },
    },
    {
      id: uuidv4(),
      type: 'footer',
      content: {
        companyName: '{{store_name}}',
        address: 'Votre adresse',
        unsubscribeText: 'Se désabonner de cette newsletter',
        unsubscribeUrl: '#unsubscribe',
        copyright: '© {{current_year}} {{store_name}}',
      },
      style: { padding: '30px 20px', backgroundColor: '#f5f5f5' },
    },
  ],
};

export const templatePresets: TemplatePreset[] = [
  // WordPress
  wordpressOrderConfirmation,
  wordpressPasswordReset,
  // Magento 2
  magentoOrderConfirmation,
  magentoShipment,
  // Next.js
  nextjsWelcome,
  nextjsVerification,
  nextjsPasswordReset,
  // Marketing
  marketingNewsletter,
];

export function getPresetsForPlatform(platform: Platform): TemplatePreset[] {
  return templatePresets.filter(preset => preset.platform === platform);
}

export function getPresetById(id: string): TemplatePreset | undefined {
  return templatePresets.find(preset => preset.id === id);
}
