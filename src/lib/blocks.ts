import type { EmailBlock, BlockType } from '@/types';
import { v4 as uuidv4 } from 'uuid';

export const blockDefinitions: Record<BlockType, { 
  label: string; 
  icon: string;
  description: string;
  defaultContent: Record<string, any>;
  defaultStyle: EmailBlock['style'];
}> = {
  header: {
    label: 'En-tête',
    icon: 'Layout',
    description: 'Logo et titre de l\'email',
    defaultContent: {
      logoUrl: '',
      logoAlt: 'Logo',
      title: 'Bienvenue',
      subtitle: '',
    },
    defaultStyle: {
      padding: '20px',
      textAlign: 'center',
    },
  },
  text: {
    label: 'Texte',
    icon: 'Type',
    description: 'Paragraphe ou titre',
    defaultContent: {
      text: 'Votre texte ici...',
      variant: 'paragraph',
    },
    defaultStyle: {
      padding: '10px 20px',
    },
  },
  button: {
    label: 'Bouton',
    icon: 'MousePointer',
    description: 'Bouton d\'action cliquable',
    defaultContent: {
      text: 'Cliquez ici',
      href: '#',
      variant: 'primary',
    },
    defaultStyle: {
      padding: '10px 20px',
      textAlign: 'center',
    },
  },
  image: {
    label: 'Image',
    icon: 'Image',
    description: 'Image ou bannière',
    defaultContent: {
      src: 'https://via.placeholder.com/600x300',
      alt: 'Image',
      href: '',
      width: '100%',
    },
    defaultStyle: {
      padding: '10px 0',
    },
  },
  divider: {
    label: 'Séparateur',
    icon: 'Minus',
    description: 'Ligne de séparation',
    defaultContent: {
      style: 'solid',
      color: '#e5e5e5',
      width: '1px',
    },
    defaultStyle: {
      padding: '10px 20px',
    },
  },
  spacer: {
    label: 'Espace',
    icon: 'MoveVertical',
    description: 'Espace vertical',
    defaultContent: {
      height: '20px',
    },
    defaultStyle: {},
  },
  columns: {
    label: 'Colonnes',
    icon: 'Columns',
    description: 'Disposition en colonnes',
    defaultContent: {
      columns: 2,
    },
    defaultStyle: {
      padding: '10px 0',
    },
  },
  footer: {
    label: 'Pied de page',
    icon: 'FileText',
    description: 'Informations de contact et désabonnement',
    defaultContent: {
      companyName: 'Mon Entreprise',
      address: '123 Rue Example, 75001 Paris',
      unsubscribeText: 'Se désabonner',
      unsubscribeUrl: '#unsubscribe',
      copyright: `© ${new Date().getFullYear()} Tous droits réservés`,
    },
    defaultStyle: {
      padding: '20px',
      backgroundColor: '#f5f5f5',
    },
  },
  social: {
    label: 'Réseaux sociaux',
    icon: 'Share2',
    description: 'Liens vers les réseaux sociaux',
    defaultContent: {
      networks: [
        { name: 'Facebook', url: '#' },
        { name: 'Twitter', url: '#' },
        { name: 'Instagram', url: '#' },
      ],
    },
    defaultStyle: {
      padding: '15px',
      textAlign: 'center',
    },
  },
  product: {
    label: 'Produit',
    icon: 'ShoppingBag',
    description: 'Carte produit avec image et prix',
    defaultContent: {
      name: 'Nom du produit',
      price: '29.99€',
      imageUrl: 'https://via.placeholder.com/200x200',
      description: 'Description du produit',
      buttonText: 'Acheter',
      buttonUrl: '#',
    },
    defaultStyle: {
      padding: '20px',
      textAlign: 'center',
    },
  },
  hero: {
    label: 'Hero',
    icon: 'Maximize',
    description: 'Section hero avec image de fond',
    defaultContent: {
      title: 'Titre principal',
      subtitle: 'Sous-titre descriptif',
      buttonText: 'En savoir plus',
      buttonUrl: '#',
      backgroundColor: '#3B82F6',
      backgroundImage: '',
    },
    defaultStyle: {
      padding: '40px 20px',
    },
  },
};

export function createBlock(type: BlockType): EmailBlock {
  const definition = blockDefinitions[type];
  return {
    id: uuidv4(),
    type,
    content: { ...definition.defaultContent },
    style: { ...definition.defaultStyle },
  };
}

export function getBlockLabel(type: BlockType): string {
  return blockDefinitions[type]?.label || type;
}

export function getBlockIcon(type: BlockType): string {
  return blockDefinitions[type]?.icon || 'Square';
}
