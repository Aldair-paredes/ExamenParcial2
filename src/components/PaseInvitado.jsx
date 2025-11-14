import { useState } from "react";
import React from "react";

// Componente de Modal
function Modal({
  title = "Envío realizado",
  message = "Este es un envío simulado (solo Front-End).",
  onClose,
  children 
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        {children}
        <p className="mt-4 text-sm font-semibold text-sky-700">{message}</p>
        <button
          className="mt-6 w-full rounded-lg bg-sky-600 py-2 text-white font-medium hover:bg-sky-700 transition"
          onClick={onClose}
        >
          Aceptar y Cerrar
        </button>
      </div>
    </div>
  );
}

// Componente Principal
const MAX_COMMENT_LENGTH = 120;
const TIPOS_PASE = ["General", "VIP"];

export default function CanjeCinepolis() {
  // 1. Estados requeridos
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [tipoPase, setTipoPase] = useState(TIPOS_PASE[0]); // Default: General
  const [aceptoTerminos, setAceptoTerminos] = useState(false);
  const [comentarios, setComentarios] = useState("");

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false);

  // 2. Lógica de Validación
  const validate = () => {
    const e = {};
    if (!nombre.trim()) e.nombre = "El nombre del titular es requerido.";
    
    // Validación de correo electrónico que contenga @ y tenga formato básico
    if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Ingresa un correo electrónico válido.";
    
    if (!tipoPase) e.tipoPase = "Debes seleccionar un tipo de pase.";
    
    if (!aceptoTerminos) e.aceptoTerminos = "Debes aceptar los términos y condiciones para canjear el pase.";

    if (comentarios.length > MAX_COMMENT_LENGTH) 
        e.comentarios = `Máximo ${MAX_COMMENT_LENGTH} caracteres permitidos.`;
    
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // 3. Lógica de Envío
  const onSubmit = (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    
    console.log("PAYLOAD - CANJE CINÉPOLIS", {
      nombre,
      email,
      tipoPase,
      aceptoTerminos,
      comentarios,
    });
    
    setShowModal(true);
  };

  // Lógica auxiliar para limpiar comentarios
  const handleClearComments = () => {
    setComentarios("");
    if (errors.comentarios) {
        setErrors(prev => ({ ...prev, comentarios: undefined }));
    }
  };

  const charCountColor = comentarios.length >= MAX_COMMENT_LENGTH ? "text-rose-600 font-semibold" : "text-slate-500";
  
  // 4. Renderizado del Componente
  return (
    <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 p-6 lg:grid-cols-2 lg:p-10 bg-gray-50 min-h-screen">
      <script src="https://cdn.tailwindcss.com"></script>
      <style>{`
        body { background-color: #f3f4f6; }
        .bg-cinepolis { background-color: #A01C46; } /* Color rojo oscuro/vino típico de Cinépolis */
        .text-cinepolis { color: #A01C46; }
        .border-cinepolis { border-color: #A01C46; }
      `}</style>

      <div className="lg:col-span-2 text-center">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
          Canje y Registro de Pase Cinépolis 🎬
        </h1>
        <p className="text-lg text-slate-600 mb-6">Completa tus datos para validar tu entrada.</p>
      </div>

      <form
        onSubmit={onSubmit}
        className="rounded-2xl border-t-4 border-cinepolis bg-white p-8 shadow-xl"
      >
        <h2 className="mb-6 text-2xl font-bold text-slate-900">
          Detalles del Pase
        </h2>

        {/* Campo: Nombre */}
        <label
          htmlFor="nombre"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Nombre del Titular (Requerido)
        </label>
        <input
          id="nombre"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className={`mb-2 w-full rounded-lg border px-4 py-2.5 outline-none focus:ring-2 text-black placeholder:text-slate-400 ${
            errors.nombre
              ? "border-rose-500 ring-rose-200"
              : "border-slate-300 focus:ring-sky-200"
          }`}
          placeholder="Ej: Sofía Martínez"
          aria-invalid={!!errors.nombre}
        />
        {errors.nombre && (
          <p className="mb-4 text-sm text-rose-600">{errors.nombre}</p>
        )}

        {/* Campo: Correo */}
        <label
          htmlFor="email"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Correo Electrónico (Requerido)
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={`mb-2 w-full rounded-lg border px-4 py-2.5 outline-none focus:ring-2 text-black placeholder:text-slate-400 ${
            errors.email
              ? "border-rose-500 ring-rose-200"
              : "border-slate-300 focus:ring-sky-200"
          }`}
          placeholder="tu.correo@ejemplo.com"
          aria-invalid={!!errors.email}
        />
        {errors.email && (
          <p className="mb-4 text-sm text-rose-600">{errors.email}</p>
        )}

        {/* Campo: Tipo de Pase (Radio) */}
        <fieldset className="mb-4">
          <legend className="mb-2 text-sm font-medium text-slate-700">
            Tipo de Pase (Requerido)
          </legend>
          <div className="flex gap-6">
            {TIPOS_PASE.map((tipo) => (
              <label
                key={tipo}
                className="inline-flex items-center gap-2 text-slate-700"
              >
                <input
                  type="radio"
                  name="tipoPase"
                  value={tipo}
                  checked={tipoPase === tipo}
                  onChange={(e) => setTipoPase(e.target.value)}
                  className="form-radio text-cinepolis focus:ring-cinepolis"
                />
                <span className="font-medium">{tipo}</span>
              </label>
            ))}
          </div>
          {errors.tipoPase && (
            <p className="mt-2 text-sm text-rose-600">{errors.tipoPase}</p>
          )}
        </fieldset>

        {/* Campo: Comentarios (Textarea) */}
        <label
          htmlFor="comentarios"
          className="mb-1 block text-sm font-medium text-slate-700"
        >
          Comentarios u Observaciones (Opcional, máx. {MAX_COMMENT_LENGTH})
        </label>
        <textarea
          id="comentarios"
          rows={3}
          maxLength={MAX_COMMENT_LENGTH}
          value={comentarios}
          onChange={(e) => setComentarios(e.target.value)}
          className={`mb-2 w-full rounded-lg border px-4 py-2 outline-none focus:ring-2 text-black placeholder:text-slate-400 ${
            errors.comentarios
              ? "border-rose-500 ring-rose-200"
              : "border-slate-300 focus:ring-sky-200"
          }`}
          placeholder="Ej: Requerimiento de acceso o nota especial."
          aria-invalid={!!errors.comentarios}
        />
        
        <div className="flex justify-between items-center mb-4">
            <span className={`text-sm ${charCountColor}`}>
                {comentarios.length}/{MAX_COMMENT_LENGTH} caracteres
            </span>
            <button
                type="button"
                onClick={handleClearComments}
                className="text-xs font-medium text-sky-600 hover:text-sky-800 transition duration-150"
            >
                Limpiar
            </button>
        </div>

        {errors.comentarios && (
          <p className="mb-4 text-sm text-rose-600">{errors.comentarios}</p>
        )}

        {/* Campo: Acepto Términos (Checkbox) */}
        <div className="mt-2">
          <label className="inline-flex items-start gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={aceptoTerminos}
              onChange={(e) => setAceptoTerminos(e.target.checked)}
              className="mt-1 form-checkbox text-cinepolis focus:ring-cinepolis rounded"
            />
            <span>
                Acepto los <a href="#" className="font-semibold text-cinepolis hover:text-rose-700">Términos y Condiciones</a> (Requerido).
            </span>
          </label>
          {errors.aceptoTerminos && (
            <p className="mt-2 text-sm text-rose-600">{errors.aceptoTerminos}</p>
          )}
        </div>

        <button
          type="submit"
          className="mt-6 w-full rounded-lg bg-cinepolis py-3 text-white text-lg font-bold transition hover:bg-rose-700 shadow-md"
        >
          Canjear y Obtener Boleto
        </button>
      </form>

      {/* Resumen en Vivo */}
      <aside className="rounded-2xl border-t-4 border-sky-400 bg-white p-8 shadow-xl h-fit">
        <h3 className="mb-4 text-xl font-bold text-slate-900 border-b pb-2">
          🎫 Resumen en Vivo del Pase
        </h3>
        <ul className="space-y-3 text-base text-slate-700">
          <li>
            <span className="font-semibold text-slate-900">Titular:</span> {nombre || "—"}
          </li>
          <li>
            <span className="font-semibold text-slate-900">Correo:</span> {email || "—"}
          </li>
          <li>
            <span className="font-semibold text-slate-900">Tipo de Acceso:</span> <span className={`py-0.5 px-2 rounded-full text-xs font-medium ${tipoPase === 'VIP' ? 'bg-amber-100 text-amber-800' : 'bg-green-100 text-green-800'}`}>{tipoPase}</span>
          </li>
          <li>
            <span className="font-semibold text-slate-900">Términos Aceptados:</span> {aceptoTerminos ? "✅ Sí" : "❌ No"}
          </li>
          <li>
            <span className="font-semibold text-slate-900">Comentarios:</span> {comentarios || "Ninguno"}
          </li>
        </ul>
        <p className="mt-6 text-xs text-slate-500">* Los datos se actualizan automáticamente al escribir.</p>
      </aside>

      {/* Modal de Envío Exitoso */}
      {showModal && (
        <Modal
          title="🎉 ¡Canje Exitoso!"
          message="Envío exitoso."
          onClose={() => setShowModal(false)}
        >
            <div className="mt-3 p-4 bg-gray-50 border rounded-lg">
                <h4 className="font-semibold text-slate-800 mb-2">Datos Enviados:</h4>
                <ul className="text-sm text-slate-600 space-y-1">
                    <li><span className="font-medium">Nombre:</span> {nombre}</li>
                    <li><span className="font-medium">Correo:</span> {email}</li>
                    <li><span className="font-medium">Tipo de Pase:</span> {tipoPase}</li>
                    <li><span className="font-medium">Términos Aceptados:</span> Sí</li>
                    <li><span className="font-medium">Comentarios:</span> {comentarios || "Ninguno"}</li>
                </ul>
            </div>
        </Modal>
      )}
    </div>
  );
}