import type { Project } from '../types'
import { sortByFocus } from '../lib/sortByFocus'
import type { FocusProfile } from '../types'

/**
 * Adicione um projeto novo copiando um objeto abaixo.
 * Não é necessário alterar componentes — só este arquivo.
 */
export const projects: Project[] = [
  {
    id: 'city-guardian',
    slug: 'city-guardian',
    title: {
      pt: 'City Guardian',
      en: 'City Guardian',
    },
    shortDescription: {
      pt: 'Jogo 2D em Java (APS UNIP): defenda a cidade do lixo vivo por 5 ondas até o chefe final.',
      en: '2D Java game (UNIP APS): defend the city from living trash across 5 waves to the final boss.',
    },
    longDescription: {
      pt: 'Problema: entregar um jogo completo em Java puro para a APS do 3º semestre (UNIP), com laço de jogo, colisões, áudio e UI.\n\nSolução: City Guardian — shooter top-down em Java2D. O lixo ganhou vida; você defende a cidade com arma de água por 5 ondas e enfrenta o Rei do Lixo.\n\nO que eu fiz: engine própria (60 TPS), cenas (menu, opções, fase, fim), mapa com colisão, inimigos com pathfinding, mixer de áudio sintetizado, config persistente e build em JAR. Também preparei uma demo web com CheerpJ (soft-render + bridge de áudio via Web Audio).\n\nResultados: jogo jogável no desktop (Java 17+) e no navegador, com código e demo públicos.',
      en: 'Problem: ship a complete pure-Java game for the 3rd-semester APS (UNIP), with game loop, collisions, audio, and UI.\n\nSolution: City Guardian — a top-down Java2D shooter. Trash came alive; defend the city with a water gun across 5 waves and defeat the Trash King.\n\nWhat I did: custom engine (60 TPS), scenes (menu, options, stage, ending), collision map, enemies with pathfinding, synthesized audio mixer, persistent config, and JAR build. Also shipped a browser demo with CheerpJ (soft-render + Web Audio bridge).\n\nResults: playable on desktop (Java 17+) and in the browser, with public code and demo.',
    },
    technologies: ['Java', 'Java2D', 'CheerpJ', 'Web Audio'],
    category: 'Web',
    coverImage: '/projects/city-guardian-cover.svg',
    gallery: ['/projects/city-guardian-cover.svg'],
    links: {
      demo: 'https://cityguardian-web.vercel.app/',
      repo: 'https://github.com/MCaetan0/Jogo',
    },
    featured: true,
    year: 2024,
    tags: ['ui', 'frontend', 'javascript'],
  },
  {
    id: 'aps-sockets',
    slug: 'aps-sockets',
    title: {
      pt: 'Mensageiro C# (Sockets)',
      en: 'C# Messenger (Sockets)',
    },
    shortDescription: {
      pt: 'Chat desktop em C# WinForms com sockets TCP (APS UNIP): conversa em tempo real e geração de relatórios.',
      en: 'Desktop C# WinForms chat over TCP sockets (UNIP APS): real-time messaging and report generation.',
    },
    longDescription: {
      pt: 'Problema: demonstrar comunicação em rede com sockets TCP em um app desktop para a APS da UNIP, com chat multi-usuário e troca de relatórios.\n\nSolução: mensageiro WinForms em C#/.NET. A primeira instância sobe TcpListener nas portas 54320 (chat) e 54321 (relatórios); outras conectam em localhost, trocam mensagens e salvam relatórios em texto via JSON.\n\nO que eu fiz: reescrevi o projeto original de Java/Swing para C#, com servidor assíncrono (Tasks), clientes WinForms, protocolo de nome/usuários, envio de relatórios e persistência em C:\\Relatorios. Documentei o passo a passo com dotnet run e dois clientes no mesmo PC.\n\nResultados: app desktop testável localmente (.NET 10 / Windows), código e README públicos no GitHub.',
      en: 'Problem: demonstrate TCP socket networking in a desktop app for the UNIP APS, with multi-user chat and report exchange.\n\nSolution: a C#/.NET WinForms messenger. The first instance hosts TcpListeners on ports 54320 (chat) and 54321 (reports); others connect on localhost, exchange messages, and save text reports via JSON.\n\nWhat I did: rewrote the original Java/Swing project to C#, with an async Task-based server, WinForms clients, a name/user protocol, report sending, and persistence under C:\\Relatorios. Documented dotnet run steps for two clients on the same machine.\n\nResults: locally runnable desktop app (.NET 10 / Windows), with public code and README on GitHub.',
    },
    technologies: ['C#', '.NET', 'WinForms', 'TCP Sockets'],
    category: 'Backend/API',
    coverImage: '/projects/aps-sockets-cover.svg',
    gallery: ['/projects/aps-sockets-cover.svg'],
    links: {
      repo: 'https://github.com/MCaetan0/APS_5_SOCKETS',
    },
    featured: false,
    year: 2025,
    tags: ['csharp', 'dotnet', 'backend', 'messaging', 'api', 'ui'],
  },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getSortedProjects(profile: FocusProfile = 'fullstack'): Project[] {
  const ranked = sortByFocus(projects, profile, { preferFeatured: true })
  if (profile !== 'fullstack') return ranked
  return ranked.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1
    return b.year - a.year
  })
}
