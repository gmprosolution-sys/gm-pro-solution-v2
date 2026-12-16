// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import heroImage from "/images/business-man-watch.jpg";
import inspectionImage from "/images/inspection.jpg";
import taxImage from "/images/tax.jpg";
import notaryImage from "/images/notary.jpg";
import submitLead from "../lib/submitLead";

const formText = {
  es: {
    titles: {
      "Auto Damage Appraisal": "Formulario de inspección de daños",
      "Tax Services": "Formulario de taxes",
      "Notary Services": "Formulario de notary",
    },
    client: "Información del cliente",
    name: "Nombre",
    email: "Correo electrónico",
    phone: "Teléfono",
    vehicle: "Información del vehículo",
    year: "Año",
    make: "Marca",
    model: "Modelo",
    color: "Color",
    damage: "Descripción de los daños",
    loss: "¿Qué pasó?",
    message: "Mensaje adicional",
    upload: "Sube documentos o fotos:",
    warning: "No envíes aquí tu Seguro Social ni datos bancarios.",
    exit: "Salir",
    send: "Enviar",
    ok: "✅ ¡Gracias! Recibimos tu información.",
    error: "⚠️ No se pudo enviar. Inténtalo otra vez o llámanos al (407) 509-9595.",
    other: "English",
  },
  en: {
    titles: {
      "Auto Damage Appraisal": "Auto Damage Appraisal Request Form",
      "Tax Services": "Tax Services Request Form",
      "Notary Services": "Notary Services Request Form",
    },
    client: "Client Information",
    name: "Name",
    email: "Email",
    phone: "Phone",
    vehicle: "Vehicle Information",
    year: "Year",
    make: "Make",
    model: "Model",
    color: "Color",
    damage: "Damage Description",
    loss: "Fact of Loss",
    message: "Additional Message",
    upload: "Upload documents or photos:",
    warning: "Do not send your Social Security number or bank information here.",
    exit: "Exit",
    send: "Send",
    ok: "✅ Thank you! Your information has been submitted successfully.",
    error: "⚠️ Something went wrong sending your request. Please try again or call us.",
    other: "Español",
  },
};

export default function Home() {
  const [selectedService, setSelectedService] = useState(null);
  const [formLanguage, setFormLanguage] = useState("en");
  const f = formText[formLanguage];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vin: "",
    year: "",
    make: "",
    model: "",
    color: "",
    damage: "",
    loss: "",
    message: "",
    file: null,
  });

  // Preguntas y Respuestas abre aquí el formulario de cada servicio
  useEffect(() => {
    const openForm = (e) => {
      setFormLanguage(e.detail.language);
      setSelectedService(e.detail.service);
    };
    window.addEventListener("open-request-form", openForm);
    return () => window.removeEventListener("open-request-form", openForm);
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await submitLead({ formType: selectedService, ...formData });
      alert(f.ok);
    } catch (error) {
      alert(f.error);
    }
    setSelectedService(null);
  };

  return (
    <motion.div
      id="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="text-white flex flex-col items-center justify-center p-6 pt-28"
    >
      {/* HEADER */}
      <div className="text-center mt-6">
        <h1 className="text-4xl font-bold">GM Pro Solution</h1>
        <p className="mt-2 text-gray-300">
          Our values — professionalism, integrity, and precision.
        </p>
        <p className="mt-2 text-lg font-semibold text-blue-300">
          Call us today: (407) 509-9595
        </p>
      </div>

      {/* HERO IMAGE */}
      <img
        src={heroImage}
        alt="Professional"
        className="mx-auto mt-8 rounded-xl shadow-lg w-80 md:w-96"
      />

      {/* SERVICES */}
      <div
        id="inspection"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full max-w-6xl"
      >
        {[
          {
            name: "Auto Damage Appraisal",
            img: inspectionImage,
            desc: "Professional vehicle inspections and appraisals.",
          },
          {
            name: "Tax Services",
            img: taxImage,
            desc: "Efficient and reliable tax filing and advisory.",
            id: "taxes",
          },
          {
            name: "Notary Services",
            img: notaryImage,
            desc: "Certified notary and document authentication.",
            id: "notary",
          },
        ].map((service) => (
          <motion.div
            key={service.name}
            id={service.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white text-gray-900 p-6 rounded-2xl shadow-lg cursor-pointer"
            onClick={() => {
              setFormLanguage("en");
              setSelectedService(service.name);
            }}
          >
            <img
              src={service.img}
              alt={service.name}
              className="rounded-lg mb-4 h-40 w-full object-cover"
            />
            <h3 className="text-xl font-bold mb-2">{service.name}</h3>
            <p>{service.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* CONTACT SECTION */}
      <div id="contact" className="mt-16 text-center max-w-xl">
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <p className="text-gray-300">
          Reach out for any of our services. We’re here to help you.
        </p>
        <p className="text-blue-300 font-semibold mt-2">
          Phone: (407) 509-9595  
          <br />
          Email: gmprosolution@gmail.com
        </p>
      </div>

      {/* MODAL FORM */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center bg-black/70 z-50"
          >
            <motion.div className="bg-white text-gray-800 p-8 rounded-2xl w-11/12 max-w-lg shadow-xl overflow-y-auto max-h-[90vh]">
              <button
                type="button"
                onClick={() => setFormLanguage(formLanguage === "es" ? "en" : "es")}
                className="block ml-auto mb-2 text-blue-700 font-semibold underline"
              >
                {f.other}
              </button>
              <h2 className="text-2xl font-bold mb-4 text-center">
                {f.titles[selectedService]}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* CLIENT INFO */}
                <div>
                  <h3 className="font-semibold mb-1">📋 {f.client}</h3>
                  <input
                    name="name"
                    onChange={handleChange}
                    placeholder={f.name}
                    className="w-full border p-2 rounded mb-2"
                    required
                  />
                  <input
                    name="email"
                    onChange={handleChange}
                    placeholder={f.email}
                    className="w-full border p-2 rounded mb-2"
                    required
                  />
                  <input
                    name="phone"
                    onChange={handleChange}
                    placeholder={f.phone}
                    className="w-full border p-2 rounded"
                  />
                </div>

                {/* VEHICLE INFO */}
                {selectedService === "Auto Damage Appraisal" && (
                  <>
                    <h3 className="font-semibold mb-1">🚗 {f.vehicle}</h3>
                    <input
                      name="vin"
                      onChange={handleChange}
                      placeholder="VIN"
                      className="w-full border p-2 rounded mb-2"
                    />
                    <input
                      name="year"
                      onChange={handleChange}
                      placeholder={f.year}
                      className="w-full border p-2 rounded mb-2"
                    />
                    <input
                      name="make"
                      onChange={handleChange}
                      placeholder={f.make}
                      className="w-full border p-2 rounded mb-2"
                    />
                    <input
                      name="model"
                      onChange={handleChange}
                      placeholder={f.model}
                      className="w-full border p-2 rounded mb-2"
                    />
                    <input
                      name="color"
                      onChange={handleChange}
                      placeholder={f.color}
                      className="w-full border p-2 rounded mb-2"
                    />
                    <textarea
                      name="damage"
                      onChange={handleChange}
                      placeholder={f.damage}
                      className="w-full border p-2 rounded mb-2"
                    />
                    <textarea
                      name="loss"
                      onChange={handleChange}
                      placeholder={f.loss}
                      className="w-full border p-2 rounded mb-2"
                    />
                  </>
                )}

                {/* MESSAGE */}
                <textarea
                  name="message"
                  onChange={handleChange}
                  placeholder={f.message}
                  className="w-full border p-2 rounded mb-2"
                />

                {/* FILE UPLOAD */}
                <div>
                  <label className="block font-semibold mb-1">
                    {f.upload}
                  </label>
                  <input
                    type="file"
                    name="file"
                    onChange={handleChange}
                    className="w-full"
                  />
                  <p className="mt-2 text-sm font-semibold text-red-700">
                    {f.warning}
                  </p>
                </div>

                {/* BUTTONS */}
                <div className="flex justify-between mt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
                  >
                    {f.exit}
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded"
                  >
                    {f.send}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <p className="mt-8 text-blue-200 italic">Hablamos Español — Contáctenos hoy.</p>

      <footer className="bg-blue-950 text-white text-center py-6 mt-12 w-full">
        <p className="text-sm">
          © {new Date().getFullYear()} GM Pro Solution. All rights reserved.
        </p>
      </footer>
    </motion.div>
  );
}
