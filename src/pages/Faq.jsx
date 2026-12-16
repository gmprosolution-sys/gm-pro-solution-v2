import React from "react";
import { useLanguage } from "../context/LanguageContext";

const faqs = {
  es: {
    title: "Preguntas y Respuestas",
    items: [
      {
        q: "¿Cómo hago una cita?",
        a: "Llama al (407) 509-9595, escribe a gmprosolution@gmail.com o usa el formulario de esta página. Atendemos de lunes a viernes, de 8 AM a 5 PM.",
        links: [
          { label: "Ir al formulario de contacto", href: "#contact-form" },
        ],
      },
      {
        q: "¿Cuánto cuestan los servicios?",
        a: "Depende del servicio y de tu caso. Contáctanos y te damos el precio antes de empezar.",
        links: [
          { label: "Pedir un precio", href: "#contact-form" },
        ],
      },
      {
        q: "¿Qué documentos necesito para mis taxes?",
        a: "Identificación con foto, Seguro Social o ITIN de todos los que van en la declaración, formularios W-2 y 1099, y la declaración del año pasado. Si tuviste seguro del Marketplace, trae también el 1095-A.",
        links: [
          { label: "Ver la lista completa", href: "/documentos-taxes-2026.html" },
          { label: "Checklist in English", href: "/tax-documents-2026.html" },
          { label: "Formulario de taxes", form: "Tax Services" },
        ],
      },
      {
        q: "Trabajo por mi cuenta y me pagan en cash. ¿Qué hago si no tengo pruebas?",
        a: "Todo ingreso se declara, aunque te paguen en cash y no recibas un 1099. Si ganaste $400 o más por tu cuenta, después de gastos, tienes que presentar taxes. Si no llevaste un registro, podemos ayudarte a reconstruirlo con lo que tengas: depósitos del banco, pagos por Zelle o Cash App, mensajes con clientes, tu calendario de trabajos y recibos de materiales. No podemos inventar ni adivinar cantidades.",
        links: [
          { label: "Ver qué puedes traer", href: "/documentos-taxes-2026.html#cash" },
          { label: "Formulario de taxes", form: "Tax Services" },
        ],
      },
      {
        q: "¿Puedo enviar mi Seguro Social por texto o correo electrónico?",
        a: "No. Para proteger tu información, trae tus documentos en persona o pídenos un enlace seguro. Tampoco los escribas en el formulario de esta página.",
      },
      {
        q: "¿Qué necesito para notarizar un documento?",
        a: "Una identificación válida con foto y el documento completo, sin espacios en blanco. Espera para firmarlo delante de la notary public. Cada persona que firma debe estar presente.",
        links: [
          { label: "Formulario de notary", form: "Notary Services" },
        ],
      },
      {
        q: "¿Se puede notarizar en línea?",
        a: "Sí, con cita previa. Se hace por videollamada y necesitas una identificación válida y un dispositivo con cámara, micrófono e internet. Pregúntanos primero si tu documento se puede notarizar así.",
        links: [
          { label: "Formulario de notary", form: "Notary Services" },
        ],
      },
      {
        q: "¿Qué necesito para una inspección de daños de mi vehículo?",
        a: "El VIN, el año, la marca y el modelo, una descripción de lo que pasó y fotos de los daños si las tienes.",
        links: [
          { label: "Formulario de inspección", form: "Auto Damage Appraisal" },
        ],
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
        links: [
          { label: "Go to the contact form", href: "#contact-form" },
        ],
      },
      {
        q: "How much do your services cost?",
        a: "It depends on the service and your case. Contact us and we will give you the price before we start.",
        links: [
          { label: "Ask for a price", href: "#contact-form" },
        ],
      },
      {
        q: "What documents do I need for my taxes?",
        a: "Photo ID, the Social Security number or ITIN of everyone on the return, W-2 and 1099 forms, and last year's return. If you had Marketplace insurance, bring Form 1095-A too.",
        links: [
          { label: "See the full checklist", href: "/tax-documents-2026.html" },
          { label: "Tax request form", form: "Tax Services" },
        ],
      },
      {
        q: "I work for myself and get paid in cash. What if I have no proof?",
        a: "All income must be reported, even if you are paid in cash and never receive a 1099. If you made $400 or more working for yourself, after expenses, you have to file a tax return. If you did not keep records, we can help you rebuild them from what you have: bank deposits, Zelle or Cash App payments, messages with clients, your work calendar and receipts for materials. We cannot make up or guess amounts.",
        links: [
          { label: "See what you can bring", href: "/tax-documents-2026.html#cash" },
          { label: "Tax request form", form: "Tax Services" },
        ],
      },
      {
        q: "Can I send my Social Security number by text or email?",
        a: "No. To protect your information, bring your documents in person or ask us for a secure link. Please don't type them into the form on this page either.",
      },
      {
        q: "What do I need to have a document notarized?",
        a: "A valid photo ID and the complete document, with no blank spaces. Wait to sign it in front of the notary public. Everyone who signs must be present.",
        links: [
          { label: "Notary request form", form: "Notary Services" },
        ],
      },
      {
        q: "Can a document be notarized online?",
        a: "Yes, by appointment. It is done by video call, and you need a valid ID and a device with a camera, microphone and internet. Ask us first whether your document can be notarized this way.",
        links: [
          { label: "Notary request form", form: "Notary Services" },
        ],
      },
      {
        q: "What do I need for a vehicle damage inspection?",
        a: "The VIN, year, make and model, a description of what happened, and photos of the damage if you have them.",
        links: [
          { label: "Inspection request form", form: "Auto Damage Appraisal" },
        ],
      },
      {
        q: "Can you give me legal or immigration advice?",
        a: "No. We are not attorneys and cannot give legal advice. For those questions, please consult a licensed attorney.",
      },
    ],
  },
};

const buttonClass = "bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded";

// Home.jsx escucha este evento y abre el formulario del servicio
const openForm = (service, language) =>
  window.dispatchEvent(new CustomEvent("open-request-form", { detail: { service, language } }));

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
            {item.links && (
              <div className="mt-4 flex flex-wrap gap-3">
                {item.links.map((link) =>
                  link.form ? (
                    <button key={link.label} type="button" onClick={() => openForm(link.form, language)} className={buttonClass}>
                      {link.label}
                    </button>
                  ) : (
                    <a key={link.label} href={link.href} className={buttonClass}>
                      {link.label}
                    </a>
                  )
                )}
              </div>
            )}
          </details>
        ))}
      </div>
    </section>
  );
};

export default Faq;
