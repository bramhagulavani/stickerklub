export const getWhatsAppNumber = () =>
  import.meta.env.VITE_WHATSAPP_NUMBER || "91XXXXXXXXXX";

export const buildCartMessage = (cartItems, customerName = "Student") => {
  if (!cartItems?.length) {
    return "Hi PasteUp! I want to place a sticker order.";
  }

  const lines = cartItems.map(
    (item, index) => `${index + 1}. ${item.name}${item.isPremium ? " (Premium)" : ""} x${item.qty} = Rs. ${item.price * item.qty}`
  );
  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return [
    `Hi PasteUp, I am ${customerName}.`,
    "I want to order these stickers:",
    ...lines,
    `Total: Rs. ${total}`,
    "Please confirm availability and delivery in Pune."
  ].join("\n");
};

export const openWhatsApp = (message) => {
  const number = getWhatsAppNumber();
  const url = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
};

export const openWhatsAppChat = () => {
  const number = getWhatsAppNumber();
  const url = `https://wa.me/${number}`;
  window.open(url, "_blank", "noopener,noreferrer");
};
