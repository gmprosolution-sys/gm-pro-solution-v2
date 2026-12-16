import React from "react";
import { useLanguage } from "../context/LanguageContext";

const faqs = {
  es: {
    title: "Preguntas y Respuestas",
    items: [
      {
        q: "¿Cómo hago una cita?",
        a: "Llama al (407) 509-9595, escribe a gmprosolution@gmail.com o usa el formulario de esta página. Atendemos de lunes a viernes, de 8 AM a 5 PM.",
      },
      {
        q: "¿Cuánto cuestan los servicios?",
        a: "Depende del servicio y de tu caso. Contáctanos y te damos el precio antes de empezar.",
      },
      {
        q: "¿Qué documentos necesito para mis taxes?",
        a: "Identificación con foto, Seguro Social o ITIN de todos los que van en la declaración, formularios W-2 y 1099, y la declaración del año pasado. Si tuviste seguro del Marketplace, trae también el 1095-A.",
      },
      {
        q: "¿Puedo enviar mi Seguro Social por texto o correo electrónico?",
        a: "No. Para proteger tu información, trae tus documentos en persona o pídenos un enlace seguro. Tampoco los escribas en el formulario de esta página.",
      },
      {
        q: "¿Qué necesito para notarizar un documento?",
        a: "Una identificación válida con foto y el documento completo, sin espacios en blanco. Espera para firmarlo delante de la notary public. Cada persona que firma debe estar presente.",
      },
      {
        q: "¿Se puede notarizar en línea?",
        a: "Sí, con cita previa. Se hace por videollamada y necesitas una identificación válida y un dispositivo con cámara, micrófono e internet. Pregúntanos primero si tu documento se puede notarizar así.",
      },
      {
        q: "¿Qué necesito para una inspección de daños de mi vehículo?",
        a: "El VIN, el año, la marca y el modelo, una descripción de lo que pasó y fotos de los daños si las tienes.",
      },
      {
        q: "¿Pueden darme asesoría legal o de inmigración?",
        a: "No. No somos abogados y no podemos dar asesoría legal. Para esas preguntas, consulta con un abogado autorizado.",
      },
    ],
  },
  en: {
    title: "Questions & Answers",
    items: [
      {
        q: "How do I make an appointment?",
        a: "Call (407) 509-9595, email gmprosolution@gmail.com, or use the form on this page. We are open Monday to Friday, 8 AM to 5 PM.",
      },
      {
        q: "How much do your services cost?",
        a: "It depends on the service and your case. Contact us and we will give you the price before we start.",
      },
      {
        q: "What documents do I need for my taxes?",
        a: "Photo ID, the Social Security number or ITIN of everyone on the return, W-2 and 1099 forms, and last year's return. If you had Marketplace insurance, bring Form 1095-A too.",
      },
      {
        q: "Can I send my Social Security number by text or email?",
        a: "No. To protect your information, bring your documents in person or ask us for a secure link. Please don't type them into the form on this page either.",
      },
      {
        q: "What do I need to have a document notarized?",
        a: "A valid photo ID and the complete document, with no blank spaces. Wait to sign it in front of the notary public. Everyone who signs must be present.",
      },
      {
        q: "Can a document be notarized online?",
        a: "Yes, by appointment. It is done by video call, and you need a valid ID and a device with a camera, microphone and internet. Ask us first whether your document can be notarized this way.",
      },
      {
        q: "What do I need for a vehicle damage inspection?",
        a: "The VIN, year, make and model, a description of what happened, and photos of the damage if you have them.",
      },
      {
        q: "Can you give me legal or immigration advice?",
        a: "No. We are not attorneys and cannot give legal advice. For those questions, please consult a licensed attorney.",
      },
    ],
  },
};

const Faq = () => {
  const { language } = useLanguage();
  const { title, items } = faqs[language];

  return (
    <section id="faq" className="py-28 px-6 bg-[#04142c] text-white">
      <h2 className="text-3xl font-bold mb-10 text-center">{title}</h2>
      <div className="max-w-3xl mx-auto space-y-4">
        {items.map((item) => (
          <details key={item.q} className="bg-[#0b264b] rounded-2xl shadow-lg p-6">
            <summary className="text-lg font-semibold cursor-pointer">{item.q}</summary>
            <p className="mt-4 text-gray-300 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default Faq;
