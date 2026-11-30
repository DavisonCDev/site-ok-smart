import lunardesDesktop from '../assets/sites/lunardes-desktop.jpg'
import lunardesMobile from '../assets/sites/lunardes-mobile.jpg'
import letsorganizaDesktop from '../assets/sites/letsorganiza-desktop.jpg'
import letsorganizaMobile from '../assets/sites/letsorganiza-mobile.jpg'
import machadoviagensDesktop from '../assets/sites/machadoviagens-desktop.jpg'
import machadoviagensMobile from '../assets/sites/machadoviagens-mobile.jpg'
import fixlednlDesktop from '../assets/sites/fixlednl-desktop.jpg'
import fixlednlMobile from '../assets/sites/fixlednl-mobile.jpg'
import financeControl from '../assets/apps/finance-control.jpg'
import financeControl2 from '../assets/apps/finance-mobile2.jpg'
import starControlDesktop from '../assets/apps/star-control.jpg'
import starControlMobile from '../assets/apps/star-mobile.jpg'
import kmDesktop from '../assets/apps/km-desktop.jpg'
import kmMobile from '../assets/apps/km-mobile.jpg'
import employeeDesktop from '../assets/apps/employee-desktop.jpg'
import employeeMobile from '../assets/apps/employee-mobile.jpg'
import activityDesktop from '../assets/apps/activity-desktop.jpg'
import activityMobile from '../assets/apps/activity-mobile.jpg'

const sites = [
  {
    name: 'Lunardes',
    url: 'https://www.lunardes.com.br',
    desktop: lunardesDesktop,
    mobile: lunardesMobile,
    description: 'Site oficial da banda Lunardes com discografia, agenda de shows, conteúdos exclusivos e loja de e-commerce para venda de merchandising.',
    tags: ['Site de Banda', 'E-commerce', 'Merchandising'],
    stack: ['React', 'Vite', 'React Router', 'Auth0', 'Firebase', 'Mercado Pago', 'Recharts', 'Lucide'],
  },
  {
    name: 'Lets Organiza',
    url: 'https://www.letsorganiza.com.br',
    desktop: letsorganizaDesktop,
    mobile: letsorganizaMobile,
    description: 'Site de Personal Organizer com mostruário de trabalhos realizados, apresentação de serviços e canal para orçamentos e agendamentos.',
    tags: ['Personal Organizer', 'Mostruário', 'Serviços'],
    stack: ['React', 'Vite', 'Framer Motion', 'Lenis', 'React Icons'],
  },
  {
    name: 'Machado Viagens',
    url: 'https://www.machadoviagens.com.br',
    desktop: machadoviagensDesktop,
    mobile: machadoviagensMobile,
    description: 'Site de agência de viagens com apresentação de destinos, roteiros personalizados e canal direto para orçamentos.',
    tags: ['Agência de Viagens', 'Roteiros', 'Orçamentos'],
    stack: ['React', 'Vite', 'Lucide'],
  },
  {
    name: 'FixLed',
    url: 'https://www.fixlednl.com.br',
    desktop: fixlednlDesktop,
    mobile: fixlednlMobile,
    description: 'Site de loja de ferragens e iluminação em Nova Lima - MG com vitrine de produtos, galeria da loja e canal para orçamentos.',
    tags: ['Loja de Ferragens', 'Catálogo', 'Varejo'],
    stack: ['React', 'Vite', 'Framer Motion', 'Swiper', 'Lucide'],
  },
]

const apps = [
  {
    name: 'Finance Control',
    mobiles: [financeControl, financeControl2],
    mobileOnly: true,
    description: 'Aplicativo mobile de controle financeiro pessoal: transações, contas, cartões de crédito, orçamento mensal e investimentos.',
    tags: ['Transações', 'Orçamento', 'Investimentos'],
    stack: ['Flutter', 'Node.js (Express)', 'MySQL'],
  },
  {
    name: 'Star Control',
    desktop: starControlDesktop,
    mobile: starControlMobile,
    description: 'Dashboard de monitoramento de artistas: audiência e crescimento no Spotify e Deezer, comparativos e insights de carreira.',
    tags: ['Monitoramento', 'Métricas', 'Insights'],
    stack: ['Flutter', 'Spring Boot (Java)', 'JWT', 'MySQL'],
  },
  {
    name: 'KM Control',
    desktop: kmDesktop,
    mobile: kmMobile,
    description: 'Controle inteligente de frota: quilometragem, franquia mensal, condutores e revisões programadas.',
    tags: ['Frota', 'Quilometragem', 'Revisões'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Spring Boot (Java 21)', 'JWT', 'PostgreSQL'],
  },
  {
    name: 'Employee Control',
    desktop: employeeDesktop,
    mobile: employeeMobile,
    description: 'Gestão de funcionários: documentação, vencimentos de ASO/CNH/PCMSO e controle de ponto.',
    tags: ['RH', 'Documentação', 'Ponto'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Spring Boot (Java 21)', 'JWT', 'PostgreSQL'],
  },
  {
    name: 'Activity Control',
    desktop: activityDesktop,
    mobile: activityMobile,
    description: 'Relatórios técnicos padronizados com evidências, fotos e histórico de serviços.',
    tags: ['Relatórios', 'Evidências', 'Histórico'],
    stack: ['React', 'Vite', 'Tailwind CSS', 'Spring Boot (Java 21)', 'JWT', 'PostgreSQL'],
  },
]

function DevicePair({ name, desktop, mobile }) {
  return (
    <div className="relative aspect-[16/9] bg-ok-dark overflow-hidden">
      <img
        src={desktop}
        alt={`${name} no desktop`}
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
      <img
        src={mobile}
        alt={`${name} no mobile`}
        className="absolute right-4 bottom-0 h-[92%] object-cover object-top rounded-t-xl border-x-2 border-t-2 border-white/15 shadow-[0_-8px_30px_rgba(0,0,0,0.6)]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-ok-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  )
}

function PhonePair({ name, mobiles }) {
  return (
    <div className="relative aspect-[16/9] bg-gradient-to-br from-ok-dark via-ok-gray to-ok-dark overflow-hidden flex items-end justify-center gap-4 px-8">
      {mobiles.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`${name} no mobile`}
          className="h-[92%] object-cover object-top rounded-t-xl border-x-2 border-t-2 border-white/15 shadow-[0_-8px_30px_rgba(0,0,0,0.6)]"
          loading="lazy"
        />
      ))}
      <div className="absolute inset-0 bg-ok-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </div>
  )
}

function SiteCard({ project }) {
  return (
    <div className="group rounded-2xl overflow-hidden bg-ok-gray border border-white/10 hover:border-ok-cyan/50 hover:shadow-[0_0_40px_rgba(0,140,255,0.15)] hover:-translate-y-2 transition-all duration-500">
      <div className="flex items-center gap-3 px-4 py-3 bg-ok-dark border-b border-white/10">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-xs text-gray-500 bg-ok-gray px-3 py-1 rounded-full truncate text-center">
            {project.url}
          </div>
        </div>
      </div>

      <a href={project.url} target="_blank" rel="noopener noreferrer" className="block">
        <DevicePair name={project.name} desktop={project.desktop} mobile={project.mobile} />
      </a>

      <CardBody project={project} />
    </div>
  )
}

function AppCard({ app, className = '' }) {
  return (
    <div className={`group rounded-2xl overflow-hidden bg-ok-gray border border-white/10 hover:border-ok-purple/60 hover:shadow-[0_0_40px_rgba(124,58,237,0.18)] hover:-translate-y-2 transition-all duration-500 ${className}`}>
      <div className="relative">
        {app.mobileOnly ? (
          <PhonePair name={app.name} mobiles={app.mobiles} />
        ) : (
          <DevicePair name={app.name} desktop={app.desktop} mobile={app.mobile} />
        )}
        <span className="absolute top-4 right-4 px-3 py-1 text-xs font-semibold text-ok-dark bg-ok-cyan rounded-full shadow-lg z-10">
          Em desenvolvimento
        </span>
      </div>

      <CardBody project={app} />
    </div>
  )
}

function CardBody({ project }) {
  return (
    <div className="p-6">
      <h3 className="text-xl font-bold text-white group-hover:text-ok-cyan transition-colors duration-300">
        {project.name}
      </h3>
      <p className="mt-3 text-gray-400 leading-relaxed text-sm">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 text-xs font-medium text-ok-cyan bg-ok-cyan/10 rounded-full border border-ok-cyan/20"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-5 pt-4 border-t border-white/5">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
          Tecnologias utilizadas
        </p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="px-2.5 py-1 text-xs font-medium text-gray-300 bg-white/5 rounded-md border border-white/10"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center mt-6 text-sm font-medium text-ok-cyan hover:text-white transition-colors duration-300"
        >
          Visitar site
          <svg
            className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
            />
          </svg>
        </a>
      )}
    </div>
  )
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 px-6 bg-ok-dark overflow-hidden">
      <div className="absolute -bottom-32 -left-32 w-[420px] h-[420px] bg-ok-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="max-w-7xl mx-auto relative">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-4">
          Nosso <span className="text-ok-cyan">portfólio</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Projetos entregues e produtos próprios, no desktop e no mobile.
        </p>

        <h3 className="font-display text-xl font-bold text-white mb-8 flex items-center gap-3">
          <span className="w-8 h-px bg-ok-cyan" />
          Sites
        </h3>
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {sites.map((project) => (
            <SiteCard key={project.name} project={project} />
          ))}
        </div>

        <h3 className="font-display text-xl font-bold text-white mb-3 flex items-center gap-3">
          <span className="w-8 h-px bg-ok-purple" />
          Aplicações
        </h3>
        <p className="text-gray-500 text-sm mb-8">
          Produtos próprios da OK Smart em desenvolvimento ativo.
        </p>
        <div className="grid lg:grid-cols-6 gap-8">
          {apps.map((app, i) => (
            <AppCard key={app.name} app={app} className={i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'} />
          ))}
        </div>
      </div>
    </section>
  )
}
