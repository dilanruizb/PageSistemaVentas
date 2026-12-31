import { contact } from "../data/content";

export function whatsappLink(message = "general") {
  return `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(contact.messages[message])}`;
}
