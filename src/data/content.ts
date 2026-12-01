// Todo o conteúdo do site. Edite aqui — os componentes só leem este arquivo.
import { GenIcon, type IconType } from 'react-icons'
import { FaBootstrap, FaGitAlt, FaJava, FaNodeJs, FaPhp, FaPython, FaReact } from 'react-icons/fa'
import { SiFlutter, SiMysql, SiPostgresql, SiTypescript } from 'react-icons/si'

// react-icons não tem o logo do n8n: glifo simples de nós conectados
const N8nIcon = GenIcon({
  tag: 'svg',
  attr: { viewBox: '0 0 24 24', fill: 'currentColor', stroke: 'currentColor' },
  child: [
    {
      tag: 'path',
      attr: {
        d: 'M6 12h4M13.5 12c2 0 2.5-4.5 4.5-4.5M13.5 12c2 0 2.5 4.5 4.5 4.5',
        fill: 'none',
        strokeWidth: '1.8',
      },
      child: [],
    },
    { tag: 'circle', attr: { cx: '3.5', cy: '12', r: '2.5', stroke: 'none' }, child: [] },
    { tag: 'circle', attr: { cx: '11.5', cy: '12', r: '2.5', stroke: 'none' }, child: [] },
    { tag: 'circle', attr: { cx: '20', cy: '7.5', r: '2.5', stroke: 'none' }, child: [] },
    { tag: 'circle', attr: { cx: '20', cy: '16.5', r: '2.5', stroke: 'none' }, child: [] },
  ],
})

export const site = {
  url: 'https://devkarlosportifolio.netlify.app',
  title: 'Karlos Henryque — Desenvolvedor Junior',
  description:
    'Portfólio de Karlos Henryque Pereira, desenvolvedor júnior focado em Java, JavaScript e Web.',
  // Repositório deste portfólio (usado no texto "Sobre mim")
  repo: 'https://github.com/KarlosHenryque/Portifolio_V',
}

export const social = {
  github: 'https://github.com/KarlosHenryque',
  linkedin: 'https://www.linkedin.com/in/karlos-henryque-b80742312/',
}

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'habilidades', label: 'Skills' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'contato', label: 'Contato' },
]

export const hero = {
  greeting: 'Olá, seja bem-vindo',
  firstName: 'Karlos',
  highlight: 'Henryque',
  lastName: 'Pereira',
  role: 'Desenvolvedor Junior',
  ctaPrimary: 'Ver Projetos',
  ctaSecondary: 'Contato',
  image: 'FotoPerfil',
  imageAlt: 'Foto de Karlos Henryque',
  badge: 'Disponível',
  badgeRest: 'para novas oportunidades',
}

export const about = {
  tag: 'Sobre mim',
  title: 'Desenvolvendo o futuro, uma linha por vez',
  image: 'notsobre',
  imageAlt: 'Notebook com código aberto em uma mesa de trabalho',
  paragraphs: [
    'Sou um desenvolvedor júnior com paixão por programação, especialmente em Java e JavaScript. Atualmente curso Engenharia de Software e busco me aprofundar cada vez mais na área.',
    'Acredito na importância de aprender continuamente e compartilhar conhecimento com outros desenvolvedores. Cada projeto é uma oportunidade de crescer.',
  ],
  // O trecho "disponível no GitHub" vira link para site.repo
  repoSentence: {
    before: 'Este portfólio foi desenvolvido por mim e está disponível no ',
    link: 'GitHub',
    after: '.',
  },
  cta: 'Entre em Contato',
}

export type Skill = { name: string; color: string; icon: IconType }

export const skills = {
  tag: 'Tecnologias',
  title: 'Habilidades',
  main: [
    { name: 'Java', color: '#E76F00', icon: FaJava },
    { name: 'Flutter', color: '#54C5F8', icon: SiFlutter },
    { name: 'TypeScript', color: '#4A90E2', icon: SiTypescript },
    { name: 'Python', color: '#4B8BBE', icon: FaPython },
    { name: 'Git', color: '#F05030', icon: FaGitAlt },
    { name: 'n8n', color: '#EA4B71', icon: N8nIcon },
  ] satisfies Skill[],
  secondaryLabel: 'Também usei em projetos',
  secondary: [
    { name: 'React', color: '#61DAFB', icon: FaReact },
    { name: 'Node.js', color: '#5FA04E', icon: FaNodeJs },
    { name: 'PostgreSQL', color: '#6B9BD1', icon: SiPostgresql },
    { name: 'PHP', color: '#8892BF', icon: FaPhp },
    { name: 'MySQL', color: '#00A8CC', icon: SiMysql },
    { name: 'Bootstrap', color: '#9B6BFF', icon: FaBootstrap },
  ] satisfies Skill[],
}

export type Project = {
  title: string
  image: string // nome do arquivo em src-images/ (sem extensão); vazio = capa gráfica
  imageAlt: string
  tags: string[]
  description: string
  github: string // vazio = sem botão do GitHub
  demo?: string // link do deploy (opcional)
  featured?: boolean // card grande
  mockup?: 'phone' // print vertical de celular: mostra dentro de uma moldura de celular
}

export const projects = {
  tag: 'Trabalhos',
  title: 'Projetos',
  githubLabel: 'Ver no GitHub',
  demoLabel: 'Ver online',
  items: [
    {
      title: 'Guardião',
      image: 'Guardiao',
      imageAlt: 'Tela inicial do app Guardião mostrando o status de conexão com o relógio',
      mockup: 'phone',
      tags: ['Flutter', 'ESP32', 'Bluetooth', 'IoT'],
      description:
        'App em Flutter que se conecta por Bluetooth a um relógio com ESP32 capaz de detectar quedas. Se não houver resposta em 30 segundos, o app liga sozinho para um contato de emergência, unindo celular e hardware.',
      github: 'https://github.com/KarlosHenryque/Aplicativo-Guardi-o',
      featured: true,
    },
    {
      title: 'NivvoBank',
      image: 'nivvobank',
      imageAlt:
        'Dashboard do NivvoBank com saldo do mês, gráfico de receitas e despesas e contas a vencer',
      tags: ['Next.js', 'Supabase', 'Playwright'],
      description:
        'Controle financeiro em Next.js com Supabase, com parcelamento, lançamentos recorrentes e testes automatizados com Playwright.',
      github: 'https://github.com/KarlosHenryque/NivvoBank',
    },
    {
      title: 'WolfGo',
      image: 'WolfGo',
      imageAlt: 'Tela inicial da plataforma WolfGo',
      tags: ['React', 'Node.js', 'PostgreSQL', 'IA'],
      description:
        'Plataforma para iniciantes na academia com geração personalizada de treinos e dietas via agente de inteligência artificial integrado com n8n. Frontend em React, backend em Node.js e banco PostgreSQL.',
      github: 'https://github.com/KarlosHenryque/WolfGo',
    },
  ] satisfies Project[],
}

export type Job = {
  company: string
  role: string
  description: string
  atual?: boolean // mostra o badge "Atual"
  tags?: string[] // tecnologias usadas
}

export const experience = {
  tag: 'Carreira',
  title: 'Experiências',
  readMore: 'Ler mais',
  readLess: 'Ler menos',
  currentLabel: 'Atual',
  items: [
    {
      company: 'Aliare',
      role: 'Desenvolvedor Júnior (Fullstack)',
      atual: true,
      description:
        'Atuo como desenvolvedor fullstack no desenvolvimento e na manutenção de sistemas corporativos. No back-end, construo APIs e regras de negócio em Java com Spring Boot, integradas a bancos PostgreSQL e Oracle. No front-end, desenvolvo as interfaces em Vue.js, entregando funcionalidades de ponta a ponta. Utilizo Docker para padronizar os ambientes de desenvolvimento e execução.',
      tags: ['Java', 'Spring Boot', 'Vue.js', 'PostgreSQL', 'Oracle', 'Docker'],
    },
    {
      company: 'Linx',
      role: 'Analista de Suporte',
      description:
        'Suporte aos clientes na resolução de dúvidas do sistema e na emissão de notas fiscais, além de treinamentos para ensinar as rotinas do sistema aos usuários. Configuração de integrações, testes de novas rotinas antes da liberação e documentação de bugs e novas versões. Análises e ajustes diretamente no banco de dados para investigar e corrigir problemas. Participação em projetos de automação com IA e na padronização de processos do time, além do treinamento de novos colaboradores.',
      tags: [
        'Suporte técnico',
        'Banco de dados',
        'Integrações',
        'Testes',
        'Automação com IA',
        'Treinamentos',
      ],
    },
    {
      company: 'Sante Sistemas',
      role: 'Desenvolvedor Web',
      description:
        'Atuação fullstack no desenvolvimento de sistemas web. No back-end, desenvolvia em Ruby on Rails com banco de dados PostgreSQL; no front-end, construía interfaces intuitivas e responsivas em HTML, CSS e JavaScript, com requisições assíncronas via AJAX. Criação e otimização de telas com foco em UX fluida, identificação, análise e correção de bugs e integração com equipes multidisciplinares.',
      tags: ['Ruby on Rails', 'PostgreSQL', 'JavaScript', 'AJAX', 'HTML/CSS'],
    },
    {
      company: 'Tecinco',
      role: 'Analista de Suporte N1',
      description:
        'Atendimento remoto a incidentes de clientes, com foco na emissão de notas fiscais eletrônicas: diagnóstico do problema, orientação ao usuário e resolução dentro dos prazos de SLA. Instalação e configuração de sistemas, configuração de integrações e suporte a periféricos. Atuação em QA, com testes de rotinas do sistema e documentação de bugs para o time de desenvolvimento. Registro detalhado de cada atendimento e atualização da base de conhecimento, ajudando a equipe a resolver casos recorrentes com mais rapidez.',
      tags: ['Suporte técnico', 'QA', 'Testes', 'Integrações', 'NF-e', 'SLA'],
    },
  ] satisfies Job[],
}

export const contact = {
  tag: 'Vamos conversar',
  title: 'Contato',
  text: 'Estou sempre aberto a novas oportunidades e colaborações. Me chama no LinkedIn ou dá uma olhada nos meus projetos no GitHub.',
  linkedin: { label: 'LinkedIn', hint: 'Me mande uma mensagem' },
  github: { label: 'GitHub', hint: 'Veja meus repositórios' },
}

export const footer = { by: 'Desenvolvido por', name: 'Karlos Henryque' }
