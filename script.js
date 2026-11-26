const $ = (id) => document.getElementById(id);

// Dados do clube
const players = CLUB_DATA.players || [];
const matches = CLUB_DATA.matches || [];
const trophies = CLUB_DATA.trophies || [];

// Evita problemas com caracteres especiais
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

// Informações gerais
if ($("year")) {
  $("year").textContent = new Date().getFullYear();
}

if ($("founded-year")) {
  $("founded-year").textContent = CLUB_DATA.foundedYear || "—";
}

if ($("club-history")) {
  $("club-history").textContent = CLUB_DATA.history || "";
}

if ($("trophy-count")) {
  $("trophy-count").textContent =
    (CLUB_DATA.milestones || []).length;
}

// Linha do tempo
if ($("timeline")) {
  $("timeline").innerHTML = (CLUB_DATA.milestones || [])
    .map(item => `
      <div class="timeline-item">
        <span>${escapeHtml(item.date)}</span>
        <strong>${escapeHtml(item.title)}</strong>
      </div>
    `).join("");
}

// ELENCO
function renderPlayers() {
  const search = $("player-search");
  const filter = $("position-filter");

  const query = search ? search.value.trim().toLowerCase() : "";
  const position = filter ? filter.value : "";

  const filtered = players.filter(player =>
    player.name.toLowerCase().includes(query) &&
    (!position || player.position === position)
  );

  if (!$("player-grid")) return;

  $("player-grid").innerHTML = filtered.length
    ? filtered.map(player => `
        <article class="player-card">
          <div class="player-name">
            ${escapeHtml(player.name)}
          </div>
          <div class="player-position">
            ${escapeHtml(player.position || "Posição não informada")}
          </div>
        </article>
      `).join("")
    : `<div class="empty-state">Nenhum jogador encontrado.</div>`;
}

// Datas
function formatDate(date) {
  if (!date) return "Data não informada";

  const d = new Date(date + "T12:00:00");

  if (isNaN(d.getTime())) return "Data não informada";

  return d.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric"
  }).replace(".", "").toUpperCase();
}

// JOGOS E ESTATÍSTICAS
function renderMatches() {
  const upcoming = matches
    .filter(match => match.status === "upcoming")
    .sort((a, b) =>
      (a.date || "").localeCompare(b.date || "")
    );

  const past = matches
    .filter(match => match.status === "played")
    .sort((a, b) =>
      (b.date || "").localeCompare(a.date || "")
    );

  // Cartões das partidas
  function matchCard(match, isPast) {
    return `
      <div class="match-item">
        <div>
          <div class="match-opponent">
            LOS PESCADORES × ${escapeHtml(match.opponent)}
          </div>
          <div class="match-meta">
            ${formatDate(match.date)}
            ${match.venue ? " · " + escapeHtml(match.venue) : ""}
          </div>
        </div>

        <div>
          <div class="match-score">
            ${isPast
              ? `${match.homeScore} — ${match.awayScore}`
              : "VS"}
          </div>
          <div class="match-status">
            ${isPast ? "FINALIZADO" : "AGENDADO"}
          </div>
        </div>
      </div>
    `;
  }

  // Próximos jogos
  if ($("upcoming-matches")) {
    $("upcoming-matches").innerHTML = upcoming.length
      ? upcoming.map(match => matchCard(match, false)).join("")
      : `<div class="empty-state">Nenhum próximo jogo cadastrado.</div>`;
  }

  // Jogos anteriores
  if ($("past-matches")) {
    $("past-matches").innerHTML = past.length
      ? past.map(match => matchCard(match, true)).join("")
      : `<div class="empty-state">Nenhum resultado cadastrado.</div>`;
  }

  // Estatísticas
  const wins = past.filter(match =>
    Number(match.homeScore) > Number(match.awayScore)
  ).length;

  const draws = past.filter(match =>
    Number(match.homeScore) === Number(match.awayScore)
  ).length;

  const losses = past.length - wins - draws;

  const goalsScored = past.reduce((total, match) =>
    total + Number(match.homeScore || 0), 0
  );

  const goalsConceded = past.reduce((total, match) =>
    total + Number(match.awayScore || 0), 0
  );

  const goalDifference = goalsScored - goalsConceded;

  if ($("stats-grid")) {
    $("stats-grid").innerHTML = [
      ["JOGOS", past.length],
      ["VITÓRIAS", wins],
      ["EMPATES", draws],
      ["DERROTAS", losses],
      ["GOLS MARCADOS", goalsScored],
      ["GOLS SOFRIDOS", goalsConceded],
      ["SALDO DE GOLS", goalDifference]
    ].map(([label, value]) => `
      <div class="stat">
        <strong>${value}</strong>
        <span>${label}</span>
      </div>
    `).join("");
  }
}

// ARTILHARIA
function renderScorers() {
  const scorers = CLUB_DATA.scorers || [];

  const sorted = [...scorers].sort((a, b) =>
    Number(b.goals) - Number(a.goals)
  );

  if (!$("scorer-table")) return;

  $("scorer-table").innerHTML = sorted.length
    ? sorted.map((player, index) => `
        <tr>
          <td>${String(index + 1).padStart(2, "0")}</td>
          <td>
            ${escapeHtml(player.name)}
            <small style="display:block;color:#888;font-size:11px">
              ${escapeHtml(player.position)}
            </small>
          </td>
          <td><strong>${Number(player.goals)}</strong></td>
        </tr>
      `).join("")
    : `<tr><td colspan="3">Nenhum gol cadastrado.</td></tr>`;
}

// EVENTOS DO ELENCO
if ($("player-search")) {
  $("player-search").addEventListener("input", renderPlayers);
}

if ($("position-filter")) {
  $("position-filter").addEventListener("change", renderPlayers);
}

// MENU
if ($("menu-toggle") && $("main-nav")) {
  $("menu-toggle").addEventListener("click", () =>
    $("main-nav").classList.toggle("open")
  );

  document.querySelectorAll("#main-nav a").forEach(link =>
    link.addEventListener("click", () =>
      $("main-nav").classList.remove("open")
    )
  );
}

// INICIALIZAÇÃO
renderPlayers();
renderMatches();
renderScorers();