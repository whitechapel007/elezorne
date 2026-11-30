const ELEZORNE_WHATSAPP_NUMBER = "2348122978069";

export const sendLeadToWhatsApp = (message: string) => {
  const url = `https://wa.me/${ELEZORNE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.location.assign(url);
};
