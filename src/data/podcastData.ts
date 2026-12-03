export interface Episode {
  id: string;
  videoId: string;
  number: string;
  title: string;
  youtubeUrl: string;
  thumbnail: string;
  fallbackThumbnail: string;
  category: string;
  confirmedGuest?: string;
  embedUrl: string;
  isLatest?: boolean;
}

export interface Guest {
  id: string;
  name: string;
  role: string;
  confirmedEpisode?: string;
  videoUrl?: string;
  topic: string;
  image: string;
  imagePosition?: string;
}

export interface StudioPhoto {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  tag: string;
}

export const PODBEST_LINKS = {
  youtube: 'https://www.youtube.com/@Podbest_oficiall',
  instagram: 'https://www.instagram.com/podbeststudios?stkn=Y2U4ZXB4YnY5YzNj&utm_source=qr',
  email: 'Podbest2@gmail.com',
  mailto: 'mailto:Podbest2@gmail.com?subject=Contato%20PodBest',
};

// Link para o site da Best Medical, com UTMs para medir o caminho Podbest -> Best Medical.
// utm_content identifica o ponto da página em que o clique aconteceu.
export const bestMedicalUrl = (content: string) =>
  `https://www.bestmedical.com.br/?utm_source=podbest&utm_medium=referral&utm_campaign=podbest-site-202612&utm_content=${content}`;

export const PODBEST_PILLARS = [
  {
    id: 'p1',
    title: 'Inovação & Biotecnologia',
    description: 'Terapias avançadas, engenharia biomédica, biossensores e a fronteira da pesquisa translacional.',
    icon: 'Dna',
    gradient: 'from-cyan-500/20 to-blue-600/20',
    borderColor: 'border-cyan-500/30',
  },
  {
    id: 'p2',
    title: 'Tecnologia Médica & Equipamentos',
    description: 'Manutenção de alta precisão, endoscopia flexível, manufatura aditiva 3D e dispositivos hospitalares.',
    icon: 'Cpu',
    gradient: 'from-blue-600/20 to-indigo-600/20',
    borderColor: 'border-blue-500/30',
  },
  {
    id: 'p3',
    title: 'Gestão, Dados & IA Clínica',
    description: 'Inteligência artificial na gestão hospitalar, tomada de decisão baseada em dados e supply chain de saúde.',
    icon: 'Activity',
    gradient: 'from-indigo-600/20 to-cyan-500/20',
    borderColor: 'border-indigo-500/30',
  },
  {
    id: 'p4',
    title: 'Pessoas & Transformadores',
    description: 'Líderes de instituições, pesquisadores, engenheiros clínicos e empreendedores que constroem a saúde.',
    icon: 'Users',
    gradient: 'from-cyan-500/20 to-emerald-500/20',
    borderColor: 'border-cyan-500/30',
  },
];

// Os 7 episódios reais do canal oficial PodBest em ordem cronológica crescente (do mais antigo para o mais recente)
export const EPISODES: Episode[] = [
  {
    id: 'ep-01',
    videoId: 'y5axn_3iIVk',
    number: '#01',
    title: 'Do projeto ao orçamento em 2 horas: o software da obra civil',
    youtubeUrl: 'https://www.youtube.com/watch?v=y5axn_3iIVk',
    thumbnail: 'https://i.ytimg.com/vi/y5axn_3iIVk/maxresdefault.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/y5axn_3iIVk/hqdefault.jpg',
    category: 'Software & Inovação',
    embedUrl: 'https://www.youtube-nocookie.com/embed/y5axn_3iIVk',
  },
  {
    id: 'ep-02',
    videoId: 'pezbX6oSeoI',
    number: '#02',
    title: 'Como a @engenheiraclinica democratiza conhecimento em tecnologias em saúde',
    youtubeUrl: 'https://www.youtube.com/watch?v=pezbX6oSeoI',
    thumbnail: 'https://i.ytimg.com/vi/pezbX6oSeoI/maxresdefault.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/pezbX6oSeoI/hqdefault.jpg',
    category: 'Tecnologia em Saúde & Educação',
    confirmedGuest: 'Mariana Brandão',
    embedUrl: 'https://www.youtube-nocookie.com/embed/pezbX6oSeoI',
  },
  {
    id: 'ep-03',
    videoId: 'odaLAT93RPk',
    number: '#03',
    title: 'Dados, Feeling e IA: Como Decidir o Futuro dos Equipamentos no Hospital',
    youtubeUrl: 'https://www.youtube.com/watch?v=odaLAT93RPk',
    thumbnail: 'https://i.ytimg.com/vi/odaLAT93RPk/maxresdefault.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/odaLAT93RPk/hqdefault.jpg',
    category: 'Inovação Hospitalar & Dados',
    embedUrl: 'https://www.youtube-nocookie.com/embed/odaLAT93RPk',
  },
  {
    id: 'ep-04',
    videoId: 'hu5rPsehoGE',
    number: '#04',
    title: 'Endoscopia flexível: manutenção, vida útil e IA | Sérgio Pitanga no Podbest',
    youtubeUrl: 'https://www.youtube.com/watch?v=hu5rPsehoGE',
    thumbnail: 'https://i.ytimg.com/vi/hu5rPsehoGE/maxresdefault.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/hu5rPsehoGE/hqdefault.jpg',
    category: 'Engenharia Clínica & Equipamentos',
    confirmedGuest: 'Sérgio Pitanga',
    embedUrl: 'https://www.youtube-nocookie.com/embed/hu5rPsehoGE',
  },
  {
    id: 'ep-05',
    videoId: '_LTHronM518',
    number: '#05',
    title: 'Supply chain, liderança e IA na gestão hospitalar | Podbest',
    youtubeUrl: 'https://www.youtube.com/watch?v=_LTHronM518',
    thumbnail: 'https://i.ytimg.com/vi/_LTHronM518/maxresdefault.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/_LTHronM518/hqdefault.jpg',
    category: 'Gestão Hospitalar & IA',
    embedUrl: 'https://www.youtube-nocookie.com/embed/_LTHronM518',
  },
  {
    id: 'ep-06',
    videoId: 'MxxXI1E8x08',
    number: '#06',
    title: 'Na saúde, o relacionamento vem antes do negócio | Yúri Araújo no Podbest',
    youtubeUrl: 'https://www.youtube.com/watch?v=MxxXI1E8x08',
    thumbnail: 'https://i.ytimg.com/vi/MxxXI1E8x08/maxresdefault.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/MxxXI1E8x08/hqdefault.jpg',
    category: 'Liderança & Negócios em Saúde',
    confirmedGuest: 'Yuri Araújo',
    embedUrl: 'https://www.youtube-nocookie.com/embed/MxxXI1E8x08',
  },
  {
    id: 'ep-07',
    videoId: 'PetLAr_B8Kg',
    number: '#07',
    title: 'Impressão 3D - Como uma peça de R$ 15 mil pode custar R$ 500 | Medical Printer no Podbest',
    youtubeUrl: 'https://www.youtube.com/watch?v=PetLAr_B8Kg',
    thumbnail: 'https://i.ytimg.com/vi/PetLAr_B8Kg/maxresdefault.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/PetLAr_B8Kg/hqdefault.jpg',
    category: 'Tecnologia Médica & Manufatura',
    confirmedGuest: 'Medical Printer 3D',
    embedUrl: 'https://www.youtube-nocookie.com/embed/PetLAr_B8Kg',
  },
  {
    id: 'ep-08',
    videoId: 'GAO-nk2-nO4',
    number: '#08',
    title: 'PodBest #01 - Do Sonho de Ser Médico à Engenharia Clínica | part. Prof. Lúcio Flávio Magalhães',
    youtubeUrl: 'https://www.youtube.com/watch?v=GAO-nk2-nO4',
    thumbnail: 'https://i.ytimg.com/vi/GAO-nk2-nO4/maxresdefault.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/GAO-nk2-nO4/hqdefault.jpg',
    category: 'Engenharia Clínica & Medicina',
    confirmedGuest: 'Prof. Lúcio Flávio Magalhães',
    embedUrl: 'https://www.youtube-nocookie.com/embed/GAO-nk2-nO4',
  },
  {
    id: 'ep-09',
    videoId: 't8aF0w7vhEQ',
    number: '#09',
    title: 'PodBest #02 - A Historia do Maior Ecossistema de Empresas da Saúde | part. Leonardo Millner',
    youtubeUrl: 'https://www.youtube.com/watch?v=t8aF0w7vhEQ',
    thumbnail: 'https://i.ytimg.com/vi/t8aF0w7vhEQ/maxresdefault.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/t8aF0w7vhEQ/hqdefault.jpg',
    category: 'Empreendedorismo & Ecossistema de Saúde',
    confirmedGuest: 'Leonardo Millner',
    embedUrl: 'https://www.youtube-nocookie.com/embed/t8aF0w7vhEQ',
  },
  {
    id: 'ep-10',
    videoId: 'IJD_G2EOcNg',
    number: '#10',
    title: 'PodBest #03 - Física Médica, Radiação e IA na Radiologia | part. Phillip Dmitruk',
    youtubeUrl: 'https://www.youtube.com/watch?v=IJD_G2EOcNg',
    thumbnail: 'https://i.ytimg.com/vi/IJD_G2EOcNg/maxresdefault.jpg',
    fallbackThumbnail: 'https://i.ytimg.com/vi/IJD_G2EOcNg/hqdefault.jpg',
    category: 'Física Médica & Radiologia',
    confirmedGuest: 'Phillip Dmitruk',
    embedUrl: 'https://www.youtube-nocookie.com/embed/IJD_G2EOcNg',
    isLatest: true,
  },
];

// Nomes de convidados informados para o projeto
// A correspondência com episódio é exibida somente quando confirmada no título real do vídeo
export const GUESTS: Guest[] = [
  {
    id: 'g-dmitruk',
    name: 'Phillip Dmitruk',
    role: 'Especialista em Física Médica & Radiologia',
    confirmedEpisode: 'Episódio #10',
    videoUrl: 'https://www.youtube.com/watch?v=IJD_G2EOcNg',
    topic: 'Física médica, segurança em radiação e o papel da inteligência artificial na radiologia',
    image: 'https://i.ytimg.com/vi/IJD_G2EOcNg/maxresdefault.jpg',
    imagePosition: 'center 30%',
  },
  {
    id: 'g-millner',
    name: 'Leonardo Millner',
    role: 'Líder Empresarial & Fundador de Ecossistema em Saúde',
    confirmedEpisode: 'Episódio #09',
    videoUrl: 'https://www.youtube.com/watch?v=t8aF0w7vhEQ',
    topic: 'A história do maior ecossistema de empresas da saúde, estratégia e inovação setorial',
    image: 'https://i.ytimg.com/vi/t8aF0w7vhEQ/maxresdefault.jpg',
    imagePosition: 'center 30%',
  },
  {
    id: 'g-lucio',
    name: 'Prof. Lúcio Flávio Magalhães',
    role: 'Professor & Especialista em Engenharia Clínica',
    confirmedEpisode: 'Episódio #08',
    videoUrl: 'https://www.youtube.com/watch?v=GAO-nk2-nO4',
    topic: 'Do sonho de ser médico à engenharia clínica e atuação transformadora na saúde',
    image: 'https://i.ytimg.com/vi/GAO-nk2-nO4/maxresdefault.jpg',
    imagePosition: 'center 30%',
  },
  {
    id: 'g-1',
    name: 'Medical Printer 3D',
    role: 'Especialista em Manufatura Aditiva & Impressão 3D Médica',
    confirmedEpisode: 'Episódio #07',
    videoUrl: 'https://www.youtube.com/watch?v=PetLAr_B8Kg',
    topic: 'Impressão 3D e redução de custos em componentes para o setor de saúde',
    image: '/Behind-the-Scenes Podcast Studio.png',
    imagePosition: 'center 30%',
  },
  {
    id: 'g-2',
    name: 'Yuri Araújo',
    role: 'Líder em Gestão e Relacionamento na Saúde',
    confirmedEpisode: 'Episódio #06',
    videoUrl: 'https://www.youtube.com/watch?v=MxxXI1E8x08',
    topic: 'Relacionamento humano e geração de valor antes do negócio na saúde',
    image: '/Behind-the-Scenes Podcast Studio.png',
    imagePosition: 'right 30%',
  },
  {
    id: 'g-3',
    name: 'Sérgio Pitanga',
    role: 'Especialista em Manutenção e Engenharia de Endoscopia',
    confirmedEpisode: 'Episódio #04',
    videoUrl: 'https://www.youtube.com/watch?v=hu5rPsehoGE',
    topic: 'Endoscopia flexível, aumento de vida útil e aplicação de inteligência artificial',
    image: '/Behind-the-Scenes Podcast Studio.png',
    imagePosition: 'left 30%',
  },
  {
    id: 'g-4',
    name: 'Mariana Brandão',
    role: 'Engenheira Clínica & Criadora da @engenheiraclinica',
    confirmedEpisode: 'Episódio #02',
    videoUrl: 'https://www.youtube.com/watch?v=pezbX6oSeoI',
    topic: 'Democratização do conhecimento e boas práticas em tecnologias hospitalares',
    image: '/foto.png',
    imagePosition: 'center',
  },
  {
    id: 'g-5',
    name: 'João Fábio Bianchi',
    role: 'Líder e Especialista Convidado do PodBest',
    topic: 'Inovação, gestão estratégica e transformação no ecossistema médico',
    image: '/Behind-the-Scenes Podcast Studio.png',
    imagePosition: 'center',
  },
  {
    id: 'g-6',
    name: 'Dr. Alexandre Hermini',
    role: 'Médico & Pesquisador Convidado do PodBest',
    topic: 'Práticas clínicas contemporâneas e adoção de novas tecnologias na medicina',
    image: '/Behind-the-Scenes Podcast Studio.png',
    imagePosition: 'right 20%',
  },
  {
    id: 'g-7',
    name: 'Roberto Gordilho',
    role: 'Especialista em Gestão e Governança na Saúde',
    topic: 'Estratégia hospitalar, liderança médica e sustentabilidade das instituições',
    image: '/Behind-the-Scenes Podcast Studio.png',
    imagePosition: 'left 20%',
  },
  {
    id: 'g-8',
    name: 'Vitor Hugo',
    role: 'Inovador & Especialista Convidado do PodBest',
    topic: 'Tecnologia aplicada e perspectivas para a modernização da saúde no Brasil',
    image: '/foto.png',
    imagePosition: 'center',
  },
];

export const STUDIO_PHOTOS: StudioPhoto[] = [
  {
    id: 'sp-1',
    title: 'Cenário Principal',
    subtitle: 'Simetria, iluminação indireta e isolamento acústico',
    description: 'O cenário oficial do PodBest conta com painéis acústicos azuis profundos, estantes com iluminação indireta quente, poltronas ergonômicas e o letreiro retroiluminado "ON AIR".',
    src: '/images/podbest-estudio.png',
    fallbackSrc: '/podbest-estudio.png',
    alt: 'Cenário simétrico azul do estúdio PodBest com poltronas pretas, estante iluminada e letreiro ON AIR',
    tag: '1. Cenário',
  },
  {
    id: 'sp-2',
    title: 'Gravação em Estúdio',
    subtitle: 'Diálogo autêntico com captação multicâmera',
    description: 'Registro ao vivo dos participantes com iluminação difusa softbox, microfonia direcional e enquadramento equilibrado entre apresentador e convidado.',
    src: '/images/podbest-gravacao-estudio.png',
    fallbackSrc: '/podbest-gravacao-estudio.png',
    alt: 'Gravação em estúdio com os participantes em diálogo e iluminação softbox',
    tag: '2. Gravação',
  },
  {
    id: 'sp-3',
    title: 'Monitoramento em Tempo Real',
    subtitle: 'Visão técnica e enquadramento de captação',
    description: 'Monitoramento direto via tripé técnico: visualização em alta definição para conferência contínua de luz, enquadramento e espontaneidade do debate.',
    src: '/images/podbest-bastidores.png',
    fallbackSrc: '/podbest-bastidores.png',
    alt: 'Monitor de câmera em tripé exibindo o enquadramento dos participantes ao vivo',
    tag: '3. Monitoramento',
  },
  {
    id: 'sp-4',
    title: 'Câmera e Produção',
    subtitle: 'Acompanhamento técnico e enquadramento cinematográfico',
    description: 'Perspectiva da câmera principal operada em estúdio: foco visual no convidado com acompanhamento detalhado de cada momento do episódio.',
    src: '/images/podbest-camera-producao.png',
    fallbackSrc: '/podbest-camera-producao.png',
    alt: 'Câmera profissional em primeiro plano captando os participantes no estúdio PodBest',
    tag: '4. Operação Técnica',
  },
];
