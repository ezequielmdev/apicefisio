import { motion } from 'framer-motion';

/**
 * Ícones SVG autorais animados para os recursos terapêuticos da Ápice:
 * - Laser de Recuperação Celular (Fotobiomodulação)
 * - Correntes TENS e FES (Eletroterapia Clínica)
 */

export function LaserTherapyIcon() {
  return (
    <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10" aria-hidden="true">
      <defs>
        <linearGradient id="apice-laser-beam" x1="22" y1="7" x2="22" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F43F5E" />
          <stop offset="1" stopColor="#FB7185" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="apice-laser-core" x1="14" y1="14" x2="30" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FB7185" />
          <stop offset="1" stopColor="#E11D48" />
        </linearGradient>
      </defs>

      {/* Ondas concêntricas de recuperação celular se expandindo */}
      <motion.circle
        cx="22"
        cy="29"
        r="5"
        stroke="#F43F5E"
        strokeWidth="1.5"
        animate={{ r: [4.5, 12.5], opacity: [0.75, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.circle
        cx="22"
        cy="29"
        r="5"
        stroke="#FB7185"
        strokeWidth="1.5"
        animate={{ r: [4.5, 12.5], opacity: [0.65, 0] }}
        transition={{ duration: 2.2, delay: 1.1, repeat: Infinity, ease: 'easeOut' }}
      />

      {/* Feixe luminoso cônico do laser */}
      <motion.path
        d="M20 9L15 29H29L24 9H20Z"
        fill="url(#apice-laser-beam)"
        animate={{ opacity: [0.45, 0.85, 0.45] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Ponteira emissora superior */}
      <rect x="17.5" y="6" width="9" height="4.5" rx="2" fill="url(#apice-laser-core)" />

      {/* Feixe central nítido */}
      <motion.line
        x1="22"
        y1="10.5"
        x2="22"
        y2="29"
        stroke="#E11D48"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ opacity: [0.65, 1, 0.65] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Ponto focal de ativação celular */}
      <motion.circle
        cx="22"
        cy="29"
        r="3.8"
        fill="url(#apice-laser-core)"
        animate={{ scale: [0.88, 1.2, 0.88] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '22px 29px' }}
      />
      <circle cx="22" cy="29" r="1.4" fill="#FFF1F2" />
    </svg>
  );
}

export function ElectrotherapyIcon() {
  return (
    <svg viewBox="0 0 44 44" fill="none" className="w-10 h-10" aria-hidden="true">
      <defs>
        <linearGradient id="apice-elec-grad" x1="8" y1="8" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#2563EB" />
        </linearGradient>
      </defs>

      {/* Halo elétrico orbital suave */}
      <motion.circle
        cx="22"
        cy="22"
        r="16.5"
        stroke="#0EA5E9"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        animate={{ rotate: -360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '22px 22px' }}
      />

      {/* Onda de impulso elétrico TENS/FES */}
      <motion.path
        d="M6.5 23H12L15 17L17.8 27"
        stroke="#0EA5E9"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ pathLength: [0.25, 1, 0.25], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.path
        d="M26.2 17L29 27L32 21H37.5"
        stroke="#2563EB"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ pathLength: [0.25, 1, 0.25], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Raio central esculpido com pulso de energia */}
      <motion.path
        d="M23.5 9.5L16.5 22.8H22L20.5 34.5L27.8 21.2H22.2L23.5 9.5Z"
        fill="url(#apice-elec-grad)"
        animate={{ scale: [0.95, 1.1, 0.95], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '22px 22px' }}
      />
    </svg>
  );
}
