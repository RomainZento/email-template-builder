import type { EmailTemplate, EmailBlock, Theme, ExportOptions, Platform } from '@/types';

// Fonction pour convertir les blocs en MJML
export function blocksToMjml(blocks: EmailBlock[], theme: Theme): string {
  return blocks.map(block => blockToMjml(block, theme)).join('\n');
}

function blockToMjml(block: EmailBlock, theme: Theme): string {
  const { type, content, style } = block;
  
  const styleAttrs = getStyleAttributes(style, theme);
  
  switch (type) {
    case 'header':
      return `
    <mj-section ${styleAttrs}>
      <mj-column>
        ${content.logoUrl ? `<mj-image src="${content.logoUrl}" alt="${content.logoAlt || 'Logo'}" width="150px" />` : ''}
        ${content.title ? `<mj-text font-size="24px" font-weight="bold" color="${theme.colors.text}" font-family="${theme.fonts.heading}">${content.title}</mj-text>` : ''}
        ${content.subtitle ? `<mj-text font-size="16px" color="${theme.colors.muted}" font-family="${theme.fonts.body}">${content.subtitle}</mj-text>` : ''}
      </mj-column>
    </mj-section>`;

    case 'text':
      const textSize = content.variant === 'heading1' ? '28px' 
        : content.variant === 'heading2' ? '22px'
        : content.variant === 'heading3' ? '18px' : '14px';
      const fontWeight = content.variant?.startsWith('heading') ? 'bold' : 'normal';
      const fontFamily = content.variant?.startsWith('heading') ? theme.fonts.heading : theme.fonts.body;
      return `
    <mj-section ${styleAttrs}>
      <mj-column>
        <mj-text font-size="${textSize}" font-weight="${fontWeight}" color="${style.color || theme.colors.text}" font-family="${fontFamily}" align="${style.textAlign || 'left'}">
          ${content.text || ''}
        </mj-text>
      </mj-column>
    </mj-section>`;

    case 'button':
      const btnBgColor = content.variant === 'secondary' ? theme.colors.secondary 
        : content.variant === 'outline' ? 'transparent' : theme.colors.primary;
      const btnTextColor = content.variant === 'outline' ? theme.colors.primary : '#ffffff';
      const btnBorder = content.variant === 'outline' ? `2px solid ${theme.colors.primary}` : 'none';
      return `
    <mj-section ${styleAttrs}>
      <mj-column>
        <mj-button background-color="${btnBgColor}" color="${btnTextColor}" border="${btnBorder}" border-radius="${theme.borderRadius}" href="${content.href || '#'}" font-family="${theme.fonts.body}">
          ${content.text || 'Cliquez ici'}
        </mj-button>
      </mj-column>
    </mj-section>`;

    case 'image':
      return `
    <mj-section ${styleAttrs}>
      <mj-column>
        <mj-image src="${content.src || 'https://via.placeholder.com/600x300'}" alt="${content.alt || 'Image'}" ${content.width ? `width="${content.width}"` : ''} ${content.href ? `href="${content.href}"` : ''} />
      </mj-column>
    </mj-section>`;

    case 'divider':
      return `
    <mj-section ${styleAttrs}>
      <mj-column>
        <mj-divider border-color="${content.color || theme.colors.muted}" border-width="${content.width || '1px'}" border-style="${content.style || 'solid'}" />
      </mj-column>
    </mj-section>`;

    case 'spacer':
      return `
    <mj-section>
      <mj-column>
        <mj-spacer height="${content.height || '20px'}" />
      </mj-column>
    </mj-section>`;

    case 'social':
      const networks = content.networks || [];
      return `
    <mj-section ${styleAttrs}>
      <mj-column>
        <mj-social font-size="15px" icon-size="30px" mode="horizontal">
          ${networks.map((n: { name: string; url: string }) => 
            `<mj-social-element name="${n.name.toLowerCase()}" href="${n.url}" />`
          ).join('\n          ')}
        </mj-social>
      </mj-column>
    </mj-section>`;

    case 'product':
      return `
    <mj-section ${styleAttrs}>
      <mj-column>
        <mj-image src="${content.imageUrl || 'https://via.placeholder.com/200x200'}" alt="${content.name || 'Produit'}" width="200px" />
        <mj-text font-size="18px" font-weight="bold" color="${theme.colors.text}" font-family="${theme.fonts.heading}" align="center">
          ${content.name || 'Nom du produit'}
        </mj-text>
        <mj-text font-size="16px" color="${theme.colors.primary}" font-family="${theme.fonts.body}" align="center">
          ${content.price || '0.00€'}
        </mj-text>
        ${content.description ? `<mj-text font-size="14px" color="${theme.colors.muted}" font-family="${theme.fonts.body}" align="center">${content.description}</mj-text>` : ''}
        ${content.buttonText ? `<mj-button background-color="${theme.colors.primary}" color="#ffffff" border-radius="${theme.borderRadius}" href="${content.buttonUrl || '#'}" font-family="${theme.fonts.body}">${content.buttonText}</mj-button>` : ''}
      </mj-column>
    </mj-section>`;

    case 'hero':
      const bgStyle = content.backgroundImage 
        ? `background-url="${content.backgroundImage}" background-size="cover" background-repeat="no-repeat"`
        : `background-color="${content.backgroundColor || theme.colors.primary}"`;
      return `
    <mj-hero mode="fixed-height" height="300px" ${bgStyle} padding="50px 0">
      <mj-text font-size="32px" font-weight="bold" color="#ffffff" font-family="${theme.fonts.heading}" align="center">
        ${content.title || 'Titre Hero'}
      </mj-text>
      ${content.subtitle ? `<mj-text font-size="18px" color="#ffffff" font-family="${theme.fonts.body}" align="center">${content.subtitle}</mj-text>` : ''}
      ${content.buttonText ? `<mj-button background-color="#ffffff" color="${theme.colors.primary}" border-radius="${theme.borderRadius}" href="${content.buttonUrl || '#'}" font-family="${theme.fonts.body}">${content.buttonText}</mj-button>` : ''}
    </mj-hero>`;

    case 'footer':
      return `
    <mj-section ${styleAttrs} padding="20px">
      <mj-column>
        ${content.companyName ? `<mj-text font-size="14px" color="${theme.colors.muted}" font-family="${theme.fonts.body}" align="center">${content.companyName}</mj-text>` : ''}
        ${content.address ? `<mj-text font-size="12px" color="${theme.colors.muted}" font-family="${theme.fonts.body}" align="center">${content.address}</mj-text>` : ''}
        ${content.unsubscribeUrl ? `<mj-text font-size="12px" color="${theme.colors.muted}" font-family="${theme.fonts.body}" align="center"><a href="${content.unsubscribeUrl}" style="color: ${theme.colors.muted};">${content.unsubscribeText || 'Se désabonner'}</a></mj-text>` : ''}
        ${content.copyright ? `<mj-text font-size="11px" color="${theme.colors.muted}" font-family="${theme.fonts.body}" align="center">${content.copyright}</mj-text>` : ''}
      </mj-column>
    </mj-section>`;

    case 'columns':
      // Handle multi-column layouts
      const children = block.children || [];
      return `
    <mj-section ${styleAttrs}>
      ${children.map(child => `
      <mj-column>
        ${blockToMjml(child, theme)}
      </mj-column>`).join('')}
    </mj-section>`;

    default:
      return '';
  }
}

function getStyleAttributes(style: EmailBlock['style'], theme: Theme): string {
  const attrs: string[] = [];
  
  if (style.backgroundColor) {
    attrs.push(`background-color="${style.backgroundColor}"`);
  }
  if (style.padding) {
    attrs.push(`padding="${style.padding}"`);
  }
  
  return attrs.join(' ');
}

// Générer le template MJML complet
export function generateMjmlTemplate(template: EmailTemplate): string {
  const { theme, blocks, preheader } = template;
  
  return `<mjml>
  <mj-head>
    <mj-title>${template.subject}</mj-title>
    ${preheader ? `<mj-preview>${preheader}</mj-preview>` : ''}
    <mj-attributes>
      <mj-all font-family="${theme.fonts.body}" />
      <mj-text color="${theme.colors.text}" line-height="1.6" />
      <mj-section background-color="${theme.colors.background}" />
    </mj-attributes>
    <mj-style>
      a { color: ${theme.colors.primary}; }
    </mj-style>
  </mj-head>
  <mj-body background-color="${theme.colors.background}">
    ${blocksToMjml(blocks, theme)}
  </mj-body>
</mjml>`;
}

// Convertir MJML en HTML
export async function mjmlToHtml(mjmlContent: string): Promise<string> {
  // Utilisation de mjml-browser pour le côté client
  if (typeof window !== 'undefined') {
    const mjml2html = (await import('mjml-browser')).default;
    const result = mjml2html(mjmlContent, {
      minify: false,
      validationLevel: 'soft',
    });
    return result.html;
  }
  
  // Côté serveur, utiliser mjml directement
  const mjml = (await import('mjml')).default;
  const result = mjml(mjmlContent, {
    minify: false,
    validationLevel: 'soft',
  });
  return result.html;
}

// Exporter le template
export async function exportTemplate(
  template: EmailTemplate, 
  options: ExportOptions
): Promise<string> {
  const mjmlContent = generateMjmlTemplate(template);
  
  if (options.format === 'mjml') {
    return options.minify ? mjmlContent.replace(/\s+/g, ' ').trim() : mjmlContent;
  }
  
  let html = await mjmlToHtml(mjmlContent);
  
  // Ajouter des wrappers spécifiques à la plateforme
  html = wrapForPlatform(html, options.platform, template);
  
  if (options.minify) {
    html = html.replace(/\s+/g, ' ').trim();
  }
  
  return html;
}

// Ajouter des wrappers spécifiques à chaque plateforme
function wrapForPlatform(html: string, platform: Platform, template: EmailTemplate): string {
  switch (platform) {
    case 'wordpress':
      return `<?php
/**
 * Email Template: ${template.name}
 * Type: ${template.emailType}
 * Platform: WordPress
 */

if (!defined('ABSPATH')) exit;
?>
${html}`;

    case 'magento2':
      return `<!--
@Subject ${template.subject}
@Type ${template.emailType}
@Platform Magento 2
-->
${html}`;

    case 'nextjs':
      return `// Email Template: ${template.name}
// Type: ${template.emailType}
// Platform: Next.js
// 
// Utilisation avec @react-email/components ou nodemailer:
// 
// import { sendEmail } from '@/lib/email';
// await sendEmail({
//   to: user.email,
//   subject: '${template.subject}',
//   html: emailTemplate,
// });

export const emailTemplate = \`${html.replace(/`/g, '\\`')}\`;

export default emailTemplate;
`;

    default:
      return html;
  }
}
