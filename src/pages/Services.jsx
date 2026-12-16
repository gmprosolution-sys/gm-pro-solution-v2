import React from "react";
import { useLanguage } from "../context/LanguageContext";

const Services = () => {
  const { t } = useLanguage();

  const services = [
    { icon: "🚗", title: t.contactAppraisal, desc: t.serviceAppraisalDesc },
    { icon: "🧾", title: t.contactTax, desc: t.serviceTaxDesc },
    { icon: "📝", title: t.contactNotary, desc: t.serviceNotaryDesc },
    { icon: "📄", title: t.contactDocs, desc: t.serviceDocsDesc },
  ];

  return (
    <section id="services" className="py-20 bg-[#04142c] text-white text-center">
      <h2 className="text-3xl font-bold mb-10">{t.servicesTitle}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-10">
        {services.map((service, index) => (
          <div key={index} className="bg-[#0b264b] p-6 rounded-2xl shadow-lg">
            <div className="text-4xl mb-4">{service.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-300">{service.desc}</p>
          </div>
        ))}
      </div>

      {/* Florida Statutes 117.05(10): aviso obligatorio, en inglés y en español */}
      <div className="mt-12 mx-6 md:mx-auto max-w-4xl border-2 border-white rounded-2xl p-6 text-lg font-bold leading-relaxed">
        <p lang="en">
          I AM NOT AN ATTORNEY LICENSED TO PRACTICE LAW IN THE STATE OF FLORIDA, AND I MAY NOT GIVE LEGAL ADVICE OR ACCEPT FEES FOR LEGAL ADVICE.
        </p>
        <p lang="es" className="mt-4">
          NO SOY ABOGADA AUTORIZADA PARA EJERCER LA ABOGACÍA EN EL ESTADO DE FLORIDA, Y NO PUEDO DAR ASESORÍA LEGAL NI ACEPTAR HONORARIOS POR ASESORÍA LEGAL.
        </p>
      </div>
    </section>
  );
}

export default Services;
