const CLUB_DATA = {
  foundedYear: "2025",

  history: "O Los Pescadores foi fundado em 30 de junho de 2025. A equipe disputou seu primeiro campeonato em 6 de setembro de 2025, a Tche League. Em julho de 2026, participou da BEMCUP e chegou à semifinal. A história do clube continua sendo escrita a cada jogo, com união, dedicação e paixão pelo futebol.",

  // ELENCO
  players: [
    { name: "Theo Becker", number: 11, position: "Meio-campista" },
    { name: "Lucas Petry", number: 10, position: "Atacante" },
    { name: "Murilo Hexsel", number: 4, position: "Defensor" },
    { name: "Renan Dias", number: 8, position: "Defensor" },
    { name: "Davi Steffen", number: 12, position: "Goleiro" },
    { name: "Guilherme Beleti", number: 77, position: "Defensor" },
    { name: "Bernardo Fonseca", number: 7, position: "Atacante" },
    { name: "Matheus Bersch", number: null, position: "Atacante" },
    { name: "Gustavo Correia", number: null, position: "Meio-campista" },
    { name: "Gabriel Gambim", number: null, position: "Meio-campista" },
    { name: "Tavares", number: null, position: "Atacante" },
    { name: "Chico", number: null, position: "Defensor" },
    { name: "Henry", number: null, position: "Atacante" }
  ],

  // ARTILHARIA
  scorers: [
    { name: "Lucas Petry", position: "Atacante", goals: 34 },
    { name: "Theo Becker", position: "Meio-campista", goals: 13 },
    { name: "Bernardo Fonseca", position: "Atacante", goals: 7 },
    { name: "Renan Dias", position: "Defensor", goals: 5 },
    { name: "Guilherme Beleti", position: "Defensor", goals: 5 },
    { name: "Tavares", position: "Atacante", goals: 4 },
    { name: "Henry", position: "Atacante", goals: 4 },
    { name: "Matheus Bersch", position: "Atacante", goals: 1 },
    { name: "Murilo Hexsel", position: "Defensor", goals: 1 },
    { name: "Chico", position: "Defensor", goals: 1 },
    { name: "Davi Steffen", position: "Goleiro", goals: 0 },
    { name: "Gustavo Correia", position: "Meio-campista", goals: 0 },
    { name: "Gabriel Gambim", position: "Meio-campista", goals: 0 }
  ],

  // HISTÓRICO DE JOGOS
  // Primeiro placar = Los Pescadores
  // Segundo placar = adversário
  matches: [
    { opponent: "Lions", homeScore: 8, awayScore: 8, status: "played" },
    { opponent: "Lions", homeScore: 8, awayScore: 6, status: "played" },
    { opponent: "Fúria", homeScore: 9, awayScore: 11, status: "played" },
    { opponent: "Lions", homeScore: 9, awayScore: 8, status: "played" },
    { opponent: "Estrela Negra", homeScore: 2, awayScore: 10, status: "played" },
    { opponent: "Riveira", homeScore: 2, awayScore: 6, status: "played" },
    { opponent: "CSU", homeScore: 7, awayScore: 3, status: "played" },
    { opponent: "José Alvinegro", homeScore: 7, awayScore: 11, status: "played" },
    { opponent: "Vasco", homeScore: 7, awayScore: 8, status: "played" },
    { opponent: "3º Ano", homeScore: 2, awayScore: 12, status: "played" },
    { opponent: "3º Ano", homeScore: 14, awayScore: 13, status: "played" },
    { opponent: "La Firma", homeScore: 3, awayScore: 3, status: "played" },
    { opponent: "La Fúria", homeScore: 3, awayScore: 2, status: "played" },
    { opponent: "Estrela Gaúcha", homeScore: 2, awayScore: 4, status: "played" },
    {
      date: "2026-11-27",
      opponent: "José Alvinegro",
      homeScore: 3,
      awayScore: 5,
      status: "played"
    }
  ],

  // CONQUISTAS
  trophies: [
    { name: "Semifinalista — BEMCUP", year: "2026" }
  ],

  // HISTÓRIA DO CLUBE
  milestones: [
    { date: "30 JUN 2025", title: "Fundação do Los Pescadores" },
    { date: "06 SET 2025", title: "Primeiro campeonato — Tche League" },
    { date: "JUL 2026", title: "Semifinalista — BEMCUP" }
  ]
};