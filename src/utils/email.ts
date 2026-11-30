const ELEZORNE_EMAIL = "ceo@elezornenig.com";

export const sendLeadToEmail = (subject: string, message: string) => {
  const mailto = `mailto:${ELEZORNE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  window.location.href = mailto;
};
