/**
 * Utility functions for generating direct WhatsApp Chat links and pre-formatted real estate inquiries.
 */

export const formatWhatsAppNumber = (phone?: string): string => {
  if (!phone) return '2348030001122'; // Default EstateHaven Official Concierge hotline
  // Clean all non-digit characters
  let clean = phone.replace(/\D/g, '');
  
  // If starts with 0 (Nigerian local format e.g. 08031234567), replace leading 0 with 234
  if (clean.startsWith('0')) {
    clean = '234' + clean.substring(1);
  } else if (!clean.startsWith('234') && clean.length === 10) {
    clean = '234' + clean;
  }
  
  return clean || '2348030001122';
};

export const generatePropertyWhatsAppMessage = (property: {
  id: string;
  title: string;
  price: number;
  city: string;
  state: string;
  address?: string;
  listingType?: string;
}): string => {
  const priceFormatted = `₦${property.price.toLocaleString()}`;
  return encodeURIComponent(
    `Hello EstateHaven, I am inquiring about the verified property listing:
📌 *${property.title}*
🆔 Ref: ${property.id}
💰 Price: ${priceFormatted}${property.listingType === 'rent' ? '/year' : ''}
📍 Location: ${property.address ? `${property.address}, ` : ''}${property.city}, ${property.state}

Is this property currently available for a private VIP viewing/inspection?`
  );
};

export const openWhatsAppLink = (phone: string, text: string) => {
  const formattedNumber = formatWhatsAppNumber(phone);
  const encodedText = encodeURIComponent(text);
  const url = `https://wa.me/${formattedNumber}?text=${encodedText}`;
  window.open(url, '_blank', 'noopener,noreferrer');
};
