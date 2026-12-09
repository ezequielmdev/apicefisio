import { motion } from 'framer-motion';

/**
 * Ícones SVG autorais luminosos com micro-animações internas,
 * otimizados para contraste elegante na seção escura "Diferenciais".
 */

export function DiffCareIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true">
      <defs>
        <linearGradient id="diff-care-g" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6EE7B7" />
          <stop offset="1" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <motion.circle
        cx="20"
        cy="20"
        r="16.5"
        stroke="#34D399"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeDasharray="4 4"
        animate={{ rotate: 360 }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '20px 20px' }}
      />
      <circle cx="17.5" cy="13.5" r="4" fill="url(#diff-care-g)" />
      <path
        d="M10.5 28.5C10.5 23.8 13.6 20.5 17.5 20.5C21.4 20.5 24.5 23.8 24.5 28.5"
        stroke="url(#diff-care-g)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <motion.g
        animate={{ scale: [1, 1.14, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '28.5px 16px' }}
      >
        <circle cx="28.5" cy="16" r="5.3" fill="#064E3B" stroke="#34D399" strokeWidth="1.6" />
        <path
          d="M26.2 16.1L27.8 17.7L30.9 14.5"
          stroke="#6EE7B7"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </svg>
  );
}

export function DiffActivityIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true">
      <defs>
        <linearGradient id="diff-wave-g" x1="5" y1="20" x2="35" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7DD3FC" />
          <stop offset="1" stopColor="#0EA5E9" />
        </linearGradient>
      </defs>
      <path
        d="M5 21H11.5L15 11.5L20 29L24.5 16L27.8 21H35"
        stroke="#38BDF8"
        strokeOpacity="0.25"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <motion.path
        d="M5 21H11.5L15 11.5L20 29L24.5 16L27.8 21H35"
        stroke="url(#diff-wave-g)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ pathLength: [0.22, 0.9, 0.22], pathOffset: [0, 0.1, 1] }}
        transition={{ duration: 2.7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.circle
        cx="15"
        cy="11.5"
        r="2.4"
        fill="#BAE6FD"
        animate={{ scale: [0.8, 1.4, 0.8], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '15px 11.5px' }}
      />
    </svg>
  );
}

export function DiffEvolutionIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true">
      <defs>
        <linearGradient id="diff-evo-g" x1="8" y1="30" x2="32" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A5B4FC" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <circle
        cx="20"
        cy="20"
        r="13.5"
        stroke="#818CF8"
        strokeOpacity="0.25"
        strokeWidth="1.8"
      />
      <motion.circle
        cx="20"
        cy="20"
        r="13.5"
        stroke="url(#diff-evo-g)"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeDasharray="85"
        animate={{ strokeDashoffset: [56, 14, 56] }}
        transition={{ duration: 3.3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '20px 20px', rotate: '-90deg' }}
      />
      <path
        d="M12.5 25L18 19.5L21.5 22.3L27.5 15"
        stroke="url(#diff-evo-g)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <motion.path
        d="M23.5 15H27.5V19"
        stroke="#C7D2FE"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ y: [0, -1.8, 0], x: [0, 1.2, 0] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

export function DiffSpaceSparklesIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true">
      <defs>
        <linearGradient id="diff-gold-g" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDE68A" />
          <stop offset="1" stopColor="#F59E0B" />
        </linearGradient>
      </defs>
      {/* Estrela principal */}
      <motion.path
        d="M18.5 7.5L21 15.2L28.5 17.5L21 19.8L18.5 27.5L16 19.8L8.5 17.5L16 15.2L18.5 7.5Z"
        fill="url(#diff-gold-g)"
        fillOpacity="0.24"
        stroke="url(#diff-gold-g)"
        strokeWidth="2"
        strokeLinejoin="round"
        animate={{ scale: [0.94, 1.07, 0.94], rotate: [0, 8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '18.5px 17.5px' }}
      />
      {/* Brilho secundário superior direito */}
      <motion.path
        d="M29.5 8L30.6 11.4L34 12.5L30.6 13.6L29.5 17L28.4 13.6L25 12.5L28.4 11.4L29.5 8Z"
        fill="#FDE68A"
        animate={{ scale: [0.7, 1.2, 0.7], opacity: [0.45, 1, 0.45] }}
        transition={{ duration: 2.1, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '29.5px 12.5px' }}
      />
      {/* Brilho inferior direito */}
      <motion.circle
        cx="28.5"
        cy="28"
        r="2.3"
        fill="#FBBF24"
        animate={{ scale: [0.75, 1.3, 0.75], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2.4, delay: 0.9, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '28.5px 28px' }}
      />
    </svg>
  );
}

export function DiffHeartCareIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true">
      <defs>
        <linearGradient id="diff-heart-g" x1="8" y1="8" x2="32" y2="33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FDA4AF" />
          <stop offset="1" stopColor="#F43F5E" />
        </linearGradient>
      </defs>
      <motion.path
        d="M20 32.5C20 32.5 7.5 24.8 7.5 15.8C7.5 11.6 10.7 8.5 14.7 8.5C17.1 8.5 19.1 9.7 20 11.5C20.9 9.7 22.9 8.5 25.3 8.5C29.3 8.5 32.5 11.6 32.5 15.8C32.5 24.8 20 32.5 20 32.5Z"
        fill="url(#diff-heart-g)"
        fillOpacity="0.2"
        animate={{ scale: [1, 1.09, 1] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '20px 20px' }}
      />
      <path
        d="M20 30.8C20 30.8 9.2 24 9.2 16C9.2 12.5 11.9 9.8 15.2 9.8C17.3 9.8 19.1 10.9 20 12.6C20.9 10.9 22.7 9.8 24.8 9.8C28.1 9.8 30.8 12.5 30.8 16C30.8 24 20 30.8 20 30.8Z"
        stroke="url(#diff-heart-g)"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <motion.path
        d="M13 19.5H16.5L18.5 15.5L21 23L23 18.5L24.5 19.5H27"
        stroke="#FECDD3"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ pathLength: [0.3, 1, 0.3], opacity: [0.55, 1, 0.55] }}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}

export function DiffShieldIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 sm:w-9 sm:h-9" aria-hidden="true">
      <defs>
        <linearGradient id="diff-shield-g" x1="10" y1="7" x2="30" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5EEAD4" />
          <stop offset="1" stopColor="#14B8A6" />
        </linearGradient>
      </defs>
      <path
        d="M20 6.5L30.5 10.8V19.6C30.5 26.3 25.9 31.4 20 33.5C14.1 31.4 9.5 26.3 9.5 19.6V10.8L20 6.5Z"
        fill="url(#diff-shield-g)"
        fillOpacity="0.16"
        stroke="url(#diff-shield-g)"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <motion.circle
        cx="20"
        cy="19.5"
        r="6.2"
        fill="#2DD4BF"
        fillOpacity="0.2"
        animate={{ scale: [0.88, 1.14, 0.88], opacity: [0.16, 0.36, 0.16] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '20px 19.5px' }}
      />
      <motion.path
        d="M15.8 19.8L18.7 22.6L24.5 16.5"
        stroke="#99F6E4"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ pathLength: [0.65, 1, 1] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </svg>
  );
}
