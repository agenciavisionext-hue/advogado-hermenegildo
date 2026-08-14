/**
 * CONFIGURAÇÃO OFICIAL DE CONTATO — HL ADVOCACIA
 * 
 * Dados extraídos diretamente do perfil oficial no Google Maps e confirmados pelo cliente:
 * - Estabelecimento: Advocacia Dr. Hermenegildo L. da Silva
 * - Endereço: Av. Calama, 1996 - São João Bosco, Porto Velho - RO, 76803-746
 * - Telefone Comercial: (69) 99275-1999
 * - WhatsApp Oficial: +55 (69) 99275-1999 (5569992751999)
 * - Email: Hldasilva39@hotmail.com
 * - Horário: Segunda a Sexta: 08:00 às 17:00
 */

export interface ContactConfig {
  firmName: string;
  lawyerName: string;
  lawyerShortName: string;
  oabNumber: string;
  experienceText: string;
  city: string;
  state: string;
  fullLocation: string;
  addressLine1: string;
  addressLine2: string;
  cep: string;
  phone: string;
  phoneRaw: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  defaultWhatsAppMessage: string;
  whatsappMessages: {
    hero: string;
    about: string;
    civel: string;
    familia: string;
    criminal: string;
    outras: string;
    footer: string;
  };
  email: string;
  businessHours: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  social: {
    instagram?: string;
    facebook?: string;
    linkedin?: string;
  };
}

export const CONTACT_CONFIG: ContactConfig = {
  firmName: 'HL Advocacia',
  lawyerName: 'Dr. Hermenegildo Lucas da Silva',
  lawyerShortName: 'Dr. Hermenegildo Lucas',
  oabNumber: 'OAB/RO 1497',
  experienceText: 'Mais de 20 anos de experiência na advocacia',
  city: 'Porto Velho',
  state: 'RO',
  fullLocation: 'Porto Velho - RO',
  addressLine1: 'Av. Calama, 1996 - São João Bosco',
  addressLine2: 'Porto Velho - RO',
  cep: '76803-746',
  phone: '(69) 99275-1999',
  phoneRaw: '+5569992751999',
  whatsappNumber: '5569992751999',
  whatsappDisplay: '(69) 99275-1999',
  defaultWhatsAppMessage: 'Olá, vim pelo site da HL Advocacia e gostaria de informações sobre atendimento.',
  whatsappMessages: {
    hero: 'Olá, vim pelo site da HL Advocacia e gostaria de agendar uma consulta jurídica.',
    about: 'Olá Dr. Hermenegildo, vim pelo site e gostaria de falar diretamente sobre uma demanda jurídica.',
    civel: 'Olá, gostaria de orientação sobre uma demanda de Direito Cível e Contratos.',
    familia: 'Olá, preciso de assessoria jurídica em matéria de Direito de Família e Sucessões.',
    criminal: 'Olá, preciso de orientação jurídica urgente em matéria de Direito Criminal.',
    outras: 'Olá, gostaria de avaliar a viabilidade de uma demanda jurídica com o Dr. Hermenegildo.',
    footer: 'Olá, gostaria de informações sobre o atendimento presencial na HL Advocacia.',
  },
  email: 'Hldasilva39@hotmail.com',
  businessHours: 'Segunda a Sexta-feira: 08:00 às 17:00',
  // URL Oficial do Google Maps da Advocacia Dr. Hermenegildo L. da Silva
  googleMapsUrl: 'https://www.google.com/maps/place/Advocacia+Dr.+Hermenegildo+L.+da+Silva/@-8.7514322,-63.8975853,17z/data=!3m1!4b1!4m6!3m5!1s0x92325ccdb9f71d59:0xc1864060c9a6203e!8m2!3d-8.7514322!4d-63.8975853!16s%2Fg%2F11b6hsq2h7',
  // Embed do Google Maps com o endereço exato
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Advocacia+Dr.+Hermenegildo+L.+da+Silva+Av.+Calama+1996+Porto+Velho+RO&t=&z=16&ie=UTF8&iwloc=&output=embed',
  social: {
    instagram: '',
  }
};

/**
 * Gera a URL oficial de redirecionamento para o WhatsApp da HL Advocacia
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const text = customMessage || CONTACT_CONFIG.defaultWhatsAppMessage;
  const encodedText = encodeURIComponent(text);
  return `https://api.whatsapp.com/send/?phone=${CONTACT_CONFIG.whatsappNumber}&text=${encodedText}&type=phone_number&app_absent=0`;
}
