"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

interface UnjbgLandingProps {
  onSubmit: () => void;
  nombreEmpresa?: string;
  submitting?: boolean;
}

export function UnjbgLanding({
  onSubmit,
  submitting = false,
}: UnjbgLandingProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberUser, setRememberUser] = useState(false);
  const [showCookiesInfo, setShowCookiesInfo] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "AULA VIRTUAL UNJBG";

    const iconLinks = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel*="icon"]')
    );
    const previousIcons = iconLinks.map((link) => ({
      link,
      href: link.getAttribute("href"),
      type: link.getAttribute("type"),
    }));

    let createdLink: HTMLLinkElement | null = null;
    if (iconLinks.length > 0) {
      iconLinks.forEach((link) => {
        link.href = "/moodle-favicon.svg";
        link.type = "image/svg+xml";
      });
    } else {
      createdLink = document.createElement("link");
      createdLink.rel = "icon";
      createdLink.type = "image/svg+xml";
      createdLink.href = "/moodle-favicon.svg";
      document.head.appendChild(createdLink);
    }

    return () => {
      document.title = previousTitle;
      previousIcons.forEach(({ link, href, type }) => {
        if (href !== null) {
          link.setAttribute("href", href);
        } else {
          link.removeAttribute("href");
        }
        if (type !== null) {
          link.setAttribute("type", type);
        } else {
          link.removeAttribute("type");
        }
      });
      if (createdLink && createdLink.parentNode) {
        createdLink.parentNode.removeChild(createdLink);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Zero-Credential Storage: Limpiar inmediatamente de la memoria React antes de notificar
    setPassword("");
    onSubmit();
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center p-3 sm:p-6 bg-cover bg-center bg-no-repeat antialiased text-[#373a3c]"
      style={{
        backgroundImage: "url('/unjbg-bg.png')",
        backgroundColor: "#efefef",
        fontFamily: "'Poppins', Arial, sans-serif",
      }}
    >
      {/* Tarjeta Centrada del Aula Virtual (Moodle Moove loginpanel) */}
      <div className="w-full max-w-[900px] my-4 sm:my-8 bg-white rounded-[6px] shadow-[0_6px_30px_rgba(0,0,0,0.08)] overflow-hidden grid grid-cols-1 md:grid-cols-12 animate-in fade-in zoom-in-95 duration-200">
        {/* Columna Izquierda (Granate Institucional UNJBG) */}
        <div className="md:col-span-7 bg-[#6d021c] text-white p-6 sm:p-8 flex flex-col justify-between relative">
          <div>
            {/* Título Principal */}
            <h2 className="text-[22px] sm:text-[26px] font-normal tracking-normal text-white leading-snug">
              AULA VIRTUAL UNJBG
            </h2>
            <hr className="w-20 border-t border-white/40 my-3" />

            {/* Subtítulo y Cookies */}
            <div className="relative flex flex-wrap items-center gap-1.5 text-[13px] text-white/95 mt-2">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-white" />
              <span>Las &apos;Cookies&apos; deben estar habilitadas en su navegador</span>
              <button
                type="button"
                onClick={() => setShowCookiesInfo((prev) => !prev)}
                title="Ayuda con Las 'Cookies' deben estar habilitadas en su navegador"
                aria-label="Ayuda con Las 'Cookies' deben estar habilitadas en su navegador"
                className="inline-flex items-center justify-center w-4 h-4 rounded-full border border-white/70 text-[10px] font-semibold text-white/90 hover:bg-white/15 transition-colors cursor-pointer shrink-0"
              >
                ?
              </button>

              {showCookiesInfo && (
                <div className="mt-2 w-full bg-white text-slate-700 rounded-md shadow-lg p-3 text-xs leading-relaxed border border-slate-200 z-20">
                  <p className="font-semibold mb-1 text-slate-900">
                    Se emplean dos &apos;cookies&apos; en este sitio:
                  </p>
                  <p className="mb-1.5">
                    La &apos;cookie&apos; esencial es la &apos;cookie&apos; de sesión, usualmente llamada MoodleSession. Usted debe permitir esta &apos;cookie&apos; en su navegador para proporcionar continuidad y mantener su ingreso de una página a otra página.
                  </p>
                  <p>
                    La otra &apos;cookie&apos; es meramente por conveniencia, y usualmente se llama MOODLEID. Únicamente recuerda su nombre de usuario dentro del navegador.
                  </p>
                </div>
              )}
            </div>

            <h3 className="text-[20px] sm:text-[23px] font-normal text-white mt-5 mb-2 leading-snug">
              Registrarse como usuario
            </h3>

            {/* Aviso de Bienvenida */}
            <div>
              <p
                className="text-center font-bold text-white text-[26px] sm:text-[31px] leading-[1.2] my-3"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                BIENVENIDO AL AULA VIRTUAL 2026
              </p>

              <div className="text-[14px] sm:text-[15px] leading-[1.6] text-white/95 space-y-3 mt-4 font-normal">
                <p>
                  Se comunica a todos los estudiantes de ingresantes 2026-II que,
                  para acceder a la plataforma del Aula Virtual deberán digitar los
                  siguientes datos:
                </p>

                <div className="space-y-0.5">
                  <p>
                    <strong className="font-bold text-white">Usuario:</strong>{" "}
                    &quot;código universitario&quot;{"  "}(ejemplo: 2026-999999)
                  </p>
                  <p>
                    <strong className="font-bold text-white">Contraseña:</strong>{" "}
                    &quot;Número de DNI&quot;
                  </p>
                  <p>
                    (Se les recuerda que deben cambiar su contraseña cuando
                    accedan por primera vez)
                  </p>
                </div>

                <p>
                  Asimismo, los horarios de clase 2026-II los puede ubicar en el
                  siguiente enlace{" "}
                  <a
                    href="#horario-2026-II"
                    onClick={(e) => e.preventDefault()}
                    className="font-bold text-white hover:underline cursor-pointer"
                  >
                    HORARIO DE CLASE 2026-II
                  </a>
                </p>

                <p>
                  <a
                    href="#manuales-y-guias"
                    onClick={(e) => e.preventDefault()}
                    className="font-bold text-white hover:underline cursor-pointer"
                  >
                    MANUALES Y GUÍAS
                  </a>
                </p>

                <p>
                  Y para dudas o consulta puede enviar un mensaje al correo de{" "}
                  <a
                    href="#correo-avirtual"
                    onClick={(e) => e.preventDefault()}
                    className="font-bold text-white hover:underline cursor-pointer"
                  >
                    avirtual@unjbg.edu.pe
                  </a>{" "}
                  o llamar al 052-583000 Anexo 2998
                </p>
              </div>
            </div>
          </div>

          {/* Pie de columna izquierda */}
          <p className="text-center text-[14px] text-white/95 mt-6">
            AULA VIRTUAL
          </p>
        </div>

        {/* Columna Derecha (Formulario de Ingreso) */}
        <div className="md:col-span-5 bg-white p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-[17px] sm:text-[18px] font-normal text-[#495057] mb-4">
              ¿Ya tiene una cuenta?
            </p>

            <form onSubmit={handleSubmit} id="login">
              {/* Grupo apilado Usuario + Contraseña como Moodle Moove */}
              <div className="border border-slate-200 rounded-[2px] overflow-hidden bg-white">
                {/* Campo Usuario */}
                <div className="flex items-stretch border-b border-slate-200 focus-within:bg-slate-50/40">
                  <div className="w-11 bg-[#f8f9fa] border-r border-slate-200 flex items-center justify-center text-[#2b3035] shrink-0">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    name="username"
                    id="username"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Usuario"
                    autoComplete="off"
                    className="flex-1 h-[42px] px-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none bg-white"
                  />
                </div>

                {/* Campo Contraseña */}
                <div className="flex items-stretch focus-within:bg-slate-50/40">
                  <div className="w-11 bg-[#f8f9fa] border-r border-slate-200 flex items-center justify-center text-[#2b3035] shrink-0">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                      aria-hidden="true"
                    >
                      <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
                    </svg>
                  </div>
                  <input
                    type="password"
                    name="password"
                    id="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Contraseña"
                    autoComplete="off"
                    spellCheck={false}
                    className="flex-1 h-[42px] px-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none bg-white"
                  />
                </div>
              </div>

              {/* Checkbox Recordar */}
              <div className="mt-3 mb-3">
                <label className="inline-flex items-center gap-2 text-[13px] text-[#495057] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    id="rememberusername"
                    checked={rememberUser}
                    onChange={(e) => setRememberUser(e.target.checked)}
                    className="h-3.5 w-3.5 rounded-[2px] border-slate-300 accent-[#6d021c]"
                  />
                  <span>Recordar nombre de usuario</span>
                </label>
              </div>

              {/* Botón Acceder */}
              <button
                type="submit"
                id="loginbtn"
                disabled={submitting}
                className="w-full h-10 bg-[#6d021c] hover:bg-[#580116] active:bg-[#440111] text-white text-[14px] font-normal rounded-[2px] transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
              >
                <span>
                  {submitting ? "Accediendo..." : "Iniciar sesión (ingresar)"}
                </span>
              </button>

              {/* Enlace Recuperar */}
              <div className="mt-3">
                <a
                  href="#recuperar"
                  onClick={(e) => e.preventDefault()}
                  className="text-[13px] text-[#6d021c] hover:underline cursor-pointer inline-block"
                >
                  ¿Olvidó su usuario o contraseña?
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
