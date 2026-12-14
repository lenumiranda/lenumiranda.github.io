// Textos de las páginas Trayectoria y Apacheta, en ES, EN y PT.
// Los usa build.mjs para generar el HTML. No se cargan en el navegador.
const DATA={
 es:{
  locale:'es-AR', back:'Volver al portafolio', lang:'Idioma', dark:'Modo oscuro', career:'Trayectoria profesional', careerIntro:'De diseñar interfaces y construir sitios a liderar implementaciones de software, automatización e IA. Este es el recorrido, de lo más reciente a los primeros proyectos.',
  entries:[
   ['2026 · Actualidad','ENTA TGA','Project Manager',['Gestiono proyectos de automatización robótica de procesos (RPA) para cinco cuentas corporativas, del relevamiento a producción.','Coordino equipos y sigo avance, horas y desvíos. Desarrollé el tablero interno, una herramienta de retrospectivas y asistentes de IA para tareas de gestión.']],
   ['2024–2026','Accusys Technology · Banco Argentino','Senior Project Manager y Product Manager',['Lideré la gestión de asistentes con IA y chatbots omnicanal, de la definición funcional a la puesta en producción.','Trabajé con negocio y tecnología en estrategia, roadmap y backlog, y coordiné dependencias, requerimientos, pruebas y entregas.']],
   ['2023–2024','Accusys Technology · Integraciones B2B','Senior Project Manager',['Lideré la implementación de software B2B para integrar a más de diez bancos nacionales con servicios del BCRA.','Coordiné alcance, plazos y entregables, y la comunicación entre clientes, equipos técnicos y dirección.']],
   ['2022–2023','Domo Solutions · AstraZeneca','Senior Project Manager',['Implementé un sistema de gestión de proyectos y armé la estructura inicial del rol de Project Manager del área.','Gestioné sitios, landing pages, aplicaciones y plataformas para eventos corporativos.']],
   ['2019–2022','Toltech Group','Junior Project Manager y Account Manager',['Gestioné proyectos y cuentas, coordiné la asignación de perfiles técnicos y administré sitios institucionales.','Implementé Monday para el seguimiento de tareas y proyectos.']],
   ['2018–2019','Toltech Group','Junior Functional Analyst',['Relevé requerimientos, diseñé interfaces y trabajé con campañas digitales y métricas de analítica.']]
  ],
  education:'Formación', studies:['Licenciatura en Sistemas de Información de las Organizaciones, UBA (en curso).','Profesora en Ciencias Económicas, IES Nº 6045 (2018). Técnica en Artes Visuales, Polivalente de Arte (2014).','Formación complementaria en Gestión de la IA (UBA), Product Management (Microsoft), metodologías ágiles (UTN), UX/UI y desarrollo web (Coderhouse). Inglés B1.'],
  tools:'Herramientas', stack:['Gestión: Azure DevOps, Jira, Microsoft Project, Dynamics 365, ClickUp y Asana.','Automatización y diseño: Claude, Power Automate, Power Apps, GitHub, HTML/CSS/JavaScript, WordPress y Figma.','Productividad: Microsoft 365 y Google Workspace.'],
  apachetaStatus:'En investigación · Educación rural', apachetaIntro:'Con NoxsLabs exploramos un asistente de voz que pueda funcionar sin internet en escuelas rurales de la Puna.',
  apachetaCta:'Abrir la maqueta interactiva',
  apachetaImage:'Maqueta visual del recorrido de investigación. No es una captura de un producto en uso.',
  apachetaProblemTitle:'El desafío', apachetaProblem:'¿Cómo aprovechar la interacción por voz en un aula donde no podés contar con una conexión estable? La idea es probar un asistente con modelos locales y uso supervisado por docentes.',
  apachetaRoleTitle:'Mi aporte', apachetaRole:'Trabajo en la investigación y definición del concepto. La maqueta convierte el plan en una subida por estaciones: de escuchar y entender a probar, construir, llevar y medir.',
  apachetaNextTitle:'Qué falta validar', apachetaNext:'Probar la demo con modelos locales en una laptop o tablet y evaluar cómo mantener la conversación dentro del tema de la clase. El proyecto sigue en investigación; todavía no está desplegado en escuelas.'
 },
 en:{
  locale:'en', back:'Back to the portfolio', lang:'Language', dark:'Dark mode', career:'Career timeline', careerIntro:'From designing interfaces and building websites to leading software, automation and AI implementations. Here’s the path, from my latest work to my first projects.',
  entries:[
   ['2026 · Present','ENTA TGA','Project Manager',['I manage robotic process automation (RPA) projects for five enterprise accounts, from discovery to production.','I coordinate teams and track progress, hours and variances. I built the internal dashboard, a retrospectives tool and AI assistants for project management tasks.']],
   ['2024–2026','Accusys Technology · Argentine Bank','Senior Project Manager and Product Manager',['I led the delivery of AI assistants and omnichannel chatbots, from requirements to production.','I worked with business and technology teams on strategy, roadmaps and backlogs, and coordinated dependencies, requirements, testing and releases.']],
   ['2023–2024','Accusys Technology · B2B integrations','Senior Project Manager',['I led a B2B software rollout integrating more than ten banks with services from Argentina’s Central Bank.','I coordinated scope, schedules, deliverables and communication with clients, technical teams and executives.']],
   ['2022–2023','Domo Solutions · AstraZeneca','Senior Project Manager',['I implemented a project management system and helped define the Project Manager role for the department.','I managed websites, landing pages, applications and corporate event platforms.']],
   ['2019–2022','Toltech Group','Junior Project Manager and Account Manager',['I managed projects and accounts, coordinated technical staffing and maintained corporate websites.','I implemented Monday for task and project tracking.']],
   ['2018–2019','Toltech Group','Junior Functional Analyst',['I gathered requirements, designed interfaces and worked with digital campaigns and analytics.']]
  ],
  education:'Education', studies:['Bachelor’s degree in Organizational Information Systems, University of Buenos Aires (in progress).','Teaching qualification in Economic Sciences, IES No. 6045 (2018). Visual Arts technician qualification, Polivalente de Arte (2014).','Additional training: AI management (UBA), product management (Microsoft), agile methods (UTN), UX/UI and web development (Coderhouse). English B1.'],
  tools:'Tools', stack:['Project management: Azure DevOps, Jira, Microsoft Project, Dynamics 365, ClickUp and Asana.','Automation and design: Claude, Power Automate, Power Apps, GitHub, HTML/CSS/JavaScript, WordPress and Figma.','Productivity: Microsoft 365 and Google Workspace.'],
  apachetaStatus:'Research · Rural education', apachetaIntro:'With NoxsLabs, we’re exploring an offline voice assistant for rural schools in the Puna.',
  apachetaCta:'Open the interactive prototype',
  apachetaImage:'Visual prototype of the research roadmap. This is not a screenshot of a deployed product.',
  apachetaProblemTitle:'The challenge', apachetaProblem:'How can teachers use a voice interface in a classroom without a reliable internet connection? The idea is to test an assistant that runs on local models under teacher supervision.',
  apachetaRoleTitle:'My contribution', apachetaRole:'I work on research and concept development. The visual prototype turns the plan into a climb with stops for listening, understanding, testing, building, bringing it to schools and measuring.',
  apachetaNextTitle:'What still needs testing', apachetaNext:'Test a demo with local models on a laptop or tablet, and evaluate how to keep the conversation on the lesson topic. The project remains in research and has not been deployed in schools.'
 },
 pt:{
  locale:'pt-BR', back:'Voltar ao portfólio', lang:'Idioma', dark:'Modo escuro', career:'Trajetória profissional', careerIntro:'Do design de interfaces e da criação de sites à liderança de implementações de software, automação e IA. Conheça minha trajetória, dos trabalhos mais recentes aos primeiros projetos.',
  entries:[
   ['2026 · Atual','ENTA TGA','Gerente de projetos',['Gerencio projetos de automação robótica de processos (RPA) para cinco contas corporativas, do levantamento à produção.','Coordeno equipes e acompanho o progresso, as horas e os desvios. Desenvolvi o painel interno, uma ferramenta de retrospectivas e assistentes de IA para tarefas de gestão.']],
   ['2024–2026','Accusys Technology · Banco Argentino','Gerente sênior de projetos e de produto',['Liderei a gestão de assistentes com IA e chatbots omnicanal, da definição funcional à produção.','Trabalhei com negócio e tecnologia na estratégia, no roadmap e no backlog, e coordenei dependências, requisitos, testes e entregas.']],
   ['2023–2024','Accusys Technology · Integrações B2B','Gerente sênior de projetos',['Liderei a implementação de software B2B para integrar mais de dez bancos a serviços do Banco Central da Argentina.','Coordenei escopo, prazos e entregas, além da comunicação entre clientes, equipes técnicas e executivos.']],
   ['2022–2023','Domo Solutions · AstraZeneca','Gerente sênior de projetos',['Implementei um sistema de gestão de projetos e estruturei a função de Project Manager da área.','Gerenciei sites, landing pages, aplicativos e plataformas para eventos corporativos.']],
   ['2019–2022','Toltech Group','Gerente júnior de projetos e de contas',['Gerenciei projetos e contas, coordenei a alocação de profissionais de tecnologia e administrei sites institucionais.','Implementei o Monday para acompanhar tarefas e projetos.']],
   ['2018–2019','Toltech Group','Analista funcional júnior',['Levantei requisitos, desenhei interfaces e trabalhei com campanhas digitais e métricas de análise.']]
  ],
  education:'Formação', studies:['Bacharelado em Sistemas de Informação das Organizações, UBA (em andamento).','Formação docente em Ciências Econômicas, IES Nº 6045 (2018). Técnica em Artes Visuais, Polivalente de Arte (2014).','Formação complementar em gestão da IA (UBA), gestão de produtos (Microsoft), métodos ágeis (UTN), UX/UI e desenvolvimento web (Coderhouse). Inglês B1.'],
  tools:'Ferramentas', stack:['Gestão: Azure DevOps, Jira, Microsoft Project, Dynamics 365, ClickUp e Asana.','Automação e design: Claude, Power Automate, Power Apps, GitHub, HTML/CSS/JavaScript, WordPress e Figma.','Produtividade: Microsoft 365 e Google Workspace.'],
  apachetaStatus:'Em pesquisa · Educação rural', apachetaIntro:'Com a NoxsLabs, exploramos um assistente de voz offline para escolas rurais da Puna.',
  apachetaCta:'Abrir o protótipo interativo',
  apachetaImage:'Protótipo visual das etapas da pesquisa. Não é uma tela de um produto em uso.',
  apachetaProblemTitle:'O desafio', apachetaProblem:'Como usar uma interface de voz em uma sala de aula sem conexão estável? A ideia é testar um assistente com modelos locais e uso supervisionado por professores.',
  apachetaRoleTitle:'Minha contribuição', apachetaRole:'Trabalho na pesquisa e na definição do conceito. O protótipo visual transforma o plano em uma subida com etapas: ouvir, entender, testar, construir, levar às escolas e medir.',
  apachetaNextTitle:'O que falta validar', apachetaNext:'Testar uma demo com modelos locais em um notebook ou tablet e avaliar como manter a conversa no tema da aula. O projeto segue em pesquisa e ainda não foi implantado em escolas.'
 }
};
