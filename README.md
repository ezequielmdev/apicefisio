# Ápice Fisioterapia Funcional — Site Institucional

Site institucional One Page desenvolvido com **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion** e **Lucide Icons**.

## Estrutura Organizada do Projeto

```text
├── .github/workflows/deploy.yml   # Deploy automático para o GitHub Pages
├── public/
│   ├── assets/                    # Logos oficiais (verde original e branca)
│   └── images/                    # Fotografias do estúdio, especialidades e corpo clínico
└── src/
    ├── components/
    │   ├── icons/                 # Ícones vetoriais (WhatsApp e redes sociais)
    │   ├── layout/                # Header, Footer, FloatingWhatsApp (desktop), MobileQuickBar (mobile)
    │   ├── legal/                 # CookieBanner (LGPD) e PrivacyModal (LGPD + Direitos Autorais)
    │   ├── sections/              # Hero, About, Services, Structure, Team, Differentials, Scheduling, FAQ, Contact
    │   └── ui/                    # Reveal e SectionHeader
    ├── context/
    │   └── LgpdContext.tsx        # Controle de consentimento LGPD e preferências
    ├── data/                      # Conteúdos 100% editáveis sem mexer nos componentes
    │   ├── siteConfig.ts          # Endereço, WhatsApp, horários, mapa, redes sociais e agenda futura
    │   ├── services.ts            # Especialidades e categorias
    │   ├── structure.ts           # Fotos e descrições da galeria da estrutura
    │   ├── team.ts                # Corpo clínico (fotos, formação, CREFITO, WhatsApp)
    │   ├── differentials.ts       # Diferenciais do estúdio
    │   └── faq.ts                 # Perguntas frequentes
    └── utils/
        └── contentProtection.ts   # Camada dissuasória anti-plágio em produção
```

## Scripts

```bash
npm install     # Instala dependências
npm run dev     # Servidor local de desenvolvimento
npm run build   # Validação TypeScript + build minificado de produção (sem sourcemaps)
npm run preview # Pré-visualização local do build de produção
```

## Direitos Autorais

© Ápice Fisioterapia Funcional. Todos os direitos reservados (Lei nº 9.610/1998).
