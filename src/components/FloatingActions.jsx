import { Phone, MessageCircle } from "lucide-react";

const phone = "+919052148926";
const message = "Hello Advocate Kagithi Ramesh Garu, I would like to enquire about your legal services. Please guide me regarding a consultation.";
const whatsapp = `https://wa.me/919052148926?text=${encodeURIComponent(message)}`;

export default function FloatingActions() {
  return <div className="floating-actions" aria-label="Quick contact">
    <a className="float-call" href={`tel:${phone}`} aria-label="Call Advocate Kagithi Ramesh"><Phone size={21} /><span>Call</span></a>
    <a className="float-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Contact on WhatsApp"><MessageCircle size={22} /><span>WhatsApp</span></a>
  </div>;
}