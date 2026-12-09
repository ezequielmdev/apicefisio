import { motion } from 'framer-motion';

/**
 * Ícones autorais animados exclusivos para a seção "Sobre a Ápice".
 * Cada ícone possui micro-animação interna orgânica (sem sacudir o símbolo inteiro)
 * e paleta sofisticada em degradês harmônicos.
 */

export function CareIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
      <defs>
        <linearGradient id="apice-care-bg" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#10B981" />
          <stop offset="1" stopColor="#047857" />
        </linearGradient>
      </defs>
      {/* Halo suave pulsante */}
      <motion.circle
        cx="20"
        cy="20"
        r="16.5"
        stroke="#10B981"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeDasharray="4 4"
        animate={{ rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '20px 20px' }}
      />
      {/* Figura humana estilizada */}
      <circle cx="17.5" cy="13.5" r="4" fill="url(#apice-care-bg)" />
      <path
        d="M10.5 28.5C10.5 23.8 13.6 20.5 17.5 20.5C21.4 20.5 24.5 23.8 24.5 28.5"
        stroke="url(#apice-care-bg)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Selo de cuidado personalizado */}
      <motion.g
        animate={{ scale: [1, 1.12, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '28px 16px' }}
      >
        <circle cx="28" cy="16" r="5.5" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.6" />
        <path
          d="M25.7 16.1L27.3 17.7L30.5 14.4"
          stroke="#059669"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}

export function FunctionalWaveIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
      <defs>
        <linearGradient id="apice-wave-grad" x1="6" y1="20" x2="34" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0EA5E9" />
          <stop offset="1" stopColor="#0284C7" />
        </linearGradient>
      </defs>
      {/* Linha base translúcida */}
      <path
        d="M5 21H11.5L15 11.5L20 29L24.5 16L27.8 21H35"
        stroke="#0EA5E9"
        strokeOpacity="0.22"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Traço cinético animado percorrendo a onda */}
      <motion.path
        d="M5 21H11.5L15 11.5L20 29L24.5 16L27.8 21H35"
        stroke="url(#apice-wave-grad)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0.25, pathOffset: 0 }}
        animate={{ pathLength: [0.2, 0.85, 0.2], pathOffset: [0, 0.15, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Ponto de energia no pico */}
      <motion.circle
        cx="15"
        cy="11.5"
        r="2.4"
        fill="#38BDF8"
        animate={{ scale: [0.8, 1.35, 0.8], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '15px 11.5px' }}
      />
    </svg>
  );
}

export function VitalityHeartIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
      <defs>
        <linearGradient id="apice-heart-grad" x1="8" y1="8" x2="32" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FB7185" />
          <stop offset="1" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      {/* Coração translúcido externo com pulso suave */}
      <motion.path
        d="M20 32.5C20 32.5 7.5 24.8 7.5 15.8C7.5 11.6 10.7 8.5 14.7 8.5C17.1 8.5 19.1 9.7 20 11.5C20.9 9.7 22.9 8.5 25.3 8.5C29.3 8.5 32.5 11.6 32.5 15.8C32.5 24.8 20 32.5 20 32.5Z"
        fill="url(#apice-heart-grad)"
        fillOpacity="0.16"
        animate={{ scale: [1, 1.09, 1] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '20px 20px' }}
      />
      {/* Coração principal */}
      <path
        d="M20 30.8C20 30.8 9.2 24 9.2 16C9.2 12.5 11.9 9.8 15.2 9.8C17.3 9.8 19.1 10.9 20 12.6C20.9 10.9 22.7 9.8 24.8 9.8C28.1 9.8 30.8 12.5 30.8 16C30.8 24 20 30.8 20 30.8Z"
        stroke="url(#apice-heart-grad)"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Linha de pulso viva interna */}
      <motion.path
        d="M13 19.5H16.5L18.5 15.5L21 23L23 18.5L24.5 19.5H27"
        stroke="#E11D48"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ pathLength: [0.3, 1, 0.3], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

export function PreventionShieldIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
      <defs>
        <linearGradient id="apice-shield-grad" x1="10" y1="7" x2="30" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#14B8A6" />
          <stop offset="1" stopColor="#0F766E" />
        </linearGradient>
      </defs>
      {/* Escudo com preenchimento duotone */}
      <path
        d="M20 6.5L30.5 10.8V19.6C30.5 26.3 25.9 31.4 20 33.5C14.1 31.4 9.5 26.3 9.5 19.6V10.8L20 6.5Z"
        fill="url(#apice-shield-grad)"
        fillOpacity="0.14"
        stroke="url(#apice-shield-grad)"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      {/* Núcleo de proteção pulsante */}
      <motion.circle
        cx="20"
        cy="19.5"
        r="6.2"
        fill="#14B8A6"
        fillOpacity="0.18"
        animate={{ scale: [0.88, 1.12, 0.88], opacity: [0.18, 0.35, 0.18] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '20px 19.5px' }}
      />
      {/* Check de segurança animado */}
      <motion.path
        d="M15.8 19.8L18.7 22.6L24.5 16.5"
        stroke="#0F766E"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ pathLength: [0.65, 1, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

export function GuidanceCompassIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
      <defs>
        <linearGradient id="apice-compass-grad" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F59E0B" />
          <stop offset="1" stopColor="#D97706" />
        </linearGradient>
      </defs>
      {/* Aro externo fixo e nítido */}
      <circle
        cx="20"
        cy="20"
        r="12.5"
        fill="#FEF3C7"
        fillOpacity="0.55"
        stroke="url(#apice-compass-grad)"
        strokeWidth="2.2"
      />
      {/* Marcadores cardeais sutis */}
      <path
        d="M20 9.5V11.2M20 28.8V30.5M9.5 20H11.2M28.8 20H30.5"
        stroke="#D97706"
        strokeOpacity="0.45"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Ponteiro girando suavemente dentro do aro */}
      <motion.g
        animate={{ rotate: [-18, 22, -18] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '20px 20px' }}
      >
        <polygon points="20,12 23,20 20,19 17,20" fill="#D97706" />
        <polygon points="20,28 23,20 20,21 17,20" fill="#F59E0B" fillOpacity="0.45" />
        <circle cx="20" cy="20" r="2" fill="#FFFBEB" stroke="#B45309" strokeWidth="1.4" />
      </motion.g>
    </svg>
  );
}

export function EvolutionApexIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-9 h-9" aria-hidden="true">
      <defs>
        <linearGradient id="apice-apex-grad" x1="8" y1="30" x2="32" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" />
          <stop offset="1" stopColor="#4338CA" />
        </linearGradient>
      </defs>
      {/* Anel externo de progresso */}
      <circle
        cx="20"
        cy="20"
        r="13"
        fill="#EEF2FF"
        fillOpacity="0.65"
        stroke="#6366F1"
        strokeOpacity="0.22"
        strokeWidth="2"
      />
      {/* Arco de evolução animado */}
      <motion.circle
        cx="20"
        cy="20"
        r="13"
        stroke="url(#apice-apex-grad)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="82"
        animate={{ strokeDashoffset: [54, 14, 54] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '20px 20px', rotate: '-90deg' }}
      />
      {/* Traço ascendente (Ápice / Evolução) */}
      <path
        d="M13 24.5L18.2 19.2L21.5 22L27 15"
        stroke="url(#apice-apex-grad)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <motion.path
        d="M23.2 15H27V18.8"
        stroke="#4338CA"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ y: [0, -1.8, 0], x: [0, 1.2, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}
