// ==========================================
// 1. NAVEGAÇÃO PRINCIPAL E SUBTABS
// ==========================================
function navegar(tela) {
  document.querySelectorAll(".tela").forEach(el => el.classList.remove("ativa"));
  document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("ativa"));

  const alvo = document.getElementById(`tela-${tela}`);
  const btn = document.getElementById(`nav-${tela}`);
  if (alvo) alvo.classList.add("ativa");
  if (btn) btn.classList.add("ativa");

  if (tela === "mapas") setTimeout(inicializarMapaExplorar, 150);
  if (tela === "desafios") renderizarDesafios();
  if (tela === "voce") atualizarPerfil();
  if (tela === "inicio") renderizarFeed();
}

function filtrarPainel(aba, btn) {
  ["feed", "clubes", "rotas", "metas"].forEach(id => {
    const el = document.getElementById(`painel-${id}`);
    if (el) el.style.display = id === aba ? "block" : "none";
  });
  document.querySelectorAll(".subtab").forEach(b => b.classList.remove("ativa"));
  if (btn) btn.classList.add("ativa");

  if (aba === "rotas") renderizarRotasSalvas();
  if (aba === "metas") atualizarMetaUI();
}

function voltarParaInicio() {
  document.getElementById("treino-escolha").style.display = "block";
  document.getElementById("treino-ativo").style.display = "none";
  document.getElementById("treino-resumo").style.display = "none";
  navegar("inicio");
}

function iniciarSugestao(modalidade) {
  navegar("treino");
  const btn = document.querySelector(`.card-modalidade[data-mod="${modalidade}"]`);
  if (btn) selecionarModalidade(modalidade, btn);
}

// ==========================================
// 2. ESCOLHA, CRONÔMETRO E FINALIZAÇÃO DO TREINO
// ==========================================
let modalidadeSelecionada = "Musculação";
let gruposSelecionados = ["peito"];
let sessaoInterval = null;
let sessaoSegundos = 0;
let sessaoPausada = false;

function selecionarModalidade(mod, btnEl) {
  modalidadeSelecionada = mod;
  document.querySelectorAll(".card-modalidade").forEach(b => b.classList.remove("selecionada"));
  if (btnEl) btnEl.classList.add("selecionada");
  const boxMusc = document.getElementById("box-escolha-musculos");
  if (boxMusc) boxMusc.style.display = mod === "Musculação" ? "block" : "none";
}

function toggleChipMusculo(chip) {
  const grupo = chip.getAttribute("data-grupo");
  chip.classList.toggle("ativo");
  if (chip.classList.contains("ativo")) {
    if (!gruposSelecionados.includes(grupo)) gruposSelecionados.push(grupo);
  } else {
    gruposSelecionados = gruposSelecionados.filter(g => g !== grupo);
  }
}

function formatarHMS(seg) {
  const h = String(Math.floor(seg / 3600)).padStart(2, "0");
  const m = String(Math.floor((seg % 3600) / 60)).padStart(2, "0");
  const s = String(seg % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function iniciarSessaoTreino() {
  if (modalidadeSelecionada === "Musculação" && gruposSelecionados.length === 0) {
    alert("Escolha pelo menos um grupo muscular.");
    return;
  }

  document.getElementById("treino-escolha").style.display = "none";
  document.getElementById("treino-resumo").style.display = "none";
  document.getElementById("treino-ativo").style.display = "block";
  document.getElementById("ativo-titulo-tipo").textContent = modalidadeSelecionada;

  clearInterval(sessaoInterval);
  sessaoSegundos = 0;
  sessaoPausada = false;
  document.getElementById("btn-pausar-treino").textContent = "⏸ Pausar";
  document.getElementById("ativo-cronometro").textContent = "00:00:00";

  sessaoInterval = setInterval(() => {
    if (!sessaoPausada) {
      sessaoSegundos++;
      document.getElementById("ativo-cronometro").textContent = formatarHMS(sessaoSegundos);
      atualizarMetricasGPS();
    }
  }, 1000);

  const isMusc = modalidadeSelecionada === "Musculação";
  document.getElementById("ativo-lista-exercicios-box").style.display = isMusc ? "block" : "none";
  document.getElementById("ativo-metricas-gps").style.display = isMusc ? "none" : "flex";
  document.getElementById("ativo-mapa-container").style.display = isMusc ? "none" : "block";

  if (isMusc) {
    renderizarExerciciosSessao(gruposSelecionados);
  } else {
    setTimeout(() => {
      inicializarMapaGPS();
      iniciarGPS();
    }, 150);
  }
}

function pausarOuRetomarTreino() {
  sessaoPausada = !sessaoPausada;
  document.getElementById("btn-pausar-treino").textContent = sessaoPausada ? "▶ Retomar" : "⏸ Pausar";
}

function finalizarSessaoTreino() {
  clearInterval(sessaoInterval);
  pararGPS();

  const isMusc = modalidadeSelecionada === "Musculação";
  const amigoInput = document.getElementById("input-amigo-treino")?.value.trim();
  const amigos = amigoInput ? [amigoInput] : [];

  const historico = obterHistoricoInicial();
  historico.unshift({
    id: Date.now(),
    data: new Date().toLocaleDateString("pt-BR"),
    hora: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    modalidade: modalidadeSelecionada,
    distanciaKm: isMusc ? 0 : Number(distanciaKm.toFixed(2)),
    tempoSeg: sessaoSegundos,
    grupos: isMusc ? [...gruposSelecionados] : [],
    amigos,
    kudos: 0,
    curtido: false,
    comentarios: []
  });
  localStorage.setItem("historico_gps", JSON.stringify(historico));
  if (document.getElementById("input-amigo-treino")) document.getElementById("input-amigo-treino").value = "";

  document.getElementById("treino-ativo").style.display = "none";
  document.getElementById("treino-resumo").style.display = "block";
  document.getElementById("resumo-tipo").textContent = modalidadeSelecionada;
  document.getElementById("resumo-tempo-dist").textContent = isMusc
    ? `Duração: ${formatarHMS(sessaoSegundos)}`
    : `Duração: ${formatarHMS(sessaoSegundos)} • Distância: ${modalidadeSelecionada === "Natação" ? Math.round(distanciaKm * 1000) + " m" : distanciaKm.toFixed(2) + " km"}`;
  document.getElementById("resumo-amigos").textContent = amigos.length ? `👥 Marcado com: ${amigos.join(", ")}` : "";

  const boxResumoMapa = document.getElementById("resumo-mapa-muscular");
  if (isMusc) {
    boxResumoMapa.style.display = "block";
    document.querySelectorAll("#resumo-mapa-muscular svg .musculo").forEach(el => el.classList.remove("ativo"));
    gruposSelecionados.forEach(g => {
      document.querySelectorAll(`#resumo-mapa-muscular svg .musc-${g}`).forEach(el => el.classList.add("ativo"));
    });
    const nomes = { peito: "Peito", costas: "Costas", biceps: "Bíceps", triceps: "Tríceps", ombros: "Ombros", pernas: "Pernas", core: "Core" };
    document.getElementById("resumo-legenda-musculos").textContent =
      "Trabalhados: " + gruposSelecionados.map(g => nomes[g] || g).join(", ");
  } else {
    boxResumoMapa.style.display = "none";
  }
}

// ==========================================
// 3. FEED INTERATIVO (KUDOS, COMENTÁRIOS, MARCAR AMIGO, COMPARTILHAR)
// ==========================================
function obterHistoricoInicial() {
  let hist = JSON.parse(localStorage.getItem("historico_gps") || "[]");
  if (hist.length === 0) {
    hist = [
      { id: 101, data: "Hoje", hora: "07:46", modalidade: "Ciclismo", distanciaKm: 21.5, tempoSeg: 3420, grupos: [], amigos: ["Alexandre Sena"], kudos: 4, curtido: false, comentarios: [{ autor: "Alexandre Sena", texto: "Pedal forte demais hoje!" }] },
      { id: 102, data: "Ontem", hora: "18:15", modalidade: "Corrida", distanciaKm: 8.2, tempoSeg: 3120, grupos: [], amigos: [], kudos: 2, curtido: false, comentarios: [] }
    ];
    localStorage.setItem("historico_gps", JSON.stringify(hist));
  }
  return hist;
}

function renderizarFeed() {
  const feed = document.getElementById("feed-atividades");
  if (!feed) return;
  const hist = obterHistoricoInicial();

  feed.innerHTML = hist.map(t => `
    <article class="card-feed">
      <div class="feed-header">
        <div class="avatar-mini">IF</div>
        <div>
          <div class="feed-nome">Igo Franco</div>
          <div class="feed-meta">${t.data} às ${t.hora || "07:00"} • ${t.modalidade} • Brasília, DF</div>
        </div>
      </div>
      ${t.amigos && t.amigos.length ? `<div class="feed-amigos">👥 Treinou com ${t.amigos.join(", ")}</div>` : ""}
      <h3 class="feed-titulo">${t.modalidade === "Musculação" ? "Treino de Musculação" : `Treino de ${t.modalidade}`}</h3>
      <div class="feed-stats">
        <div><small>${t.modalidade === "Musculação" ? "Músculos" : "Distância"}</small><strong>${t.modalidade === "Musculação" ? (t.grupos?.length || 1) + " grp" : t.distanciaKm + " km"}</strong></div>
        <div><small>Tempo</small><strong>${formatarHMS(t.tempoSeg || 0)}</strong></div>
        <div><small>Kudos</small><strong>👍 ${t.kudos || 0}</strong></div>
      </div>
      <div class="feed-acoes">
        <button class="btn-acao-social ${t.curtido ? "curtido" : ""}" onclick="darKudos(${t.id})">👍 ${t.curtido ? "Curtido" : "Kudos"}</button>
        <button class="btn-acao-social" onclick="marcarAmigoNoTreino(${t.id})">➕ Amigo</button>
        <button class="btn-acao-social" onclick="compartilharRota('${t.modalidade}', '${t.distanciaKm ? t.distanciaKm + " km" : formatarHMS(t.tempoSeg || 0)}')">🔗 Compart.</button>
      </div>
      <div class="comentarios-box">
        ${(t.comentarios || []).map(c => `<div class="comentario-item"><strong>${c.autor}:</strong> ${c.texto}</div>`).join("")}
        <div class="comentario-form">
          <input type="text" id="com-${t.id}" class="input-clean" style="flex:1; padding:5px 8px; font-size:0.78rem;" placeholder="Comentar treino...">
          <button class="btn-mini-laranja" style="padding:4px 10px;" onclick="enviarComentario(${t.id})">Enviar</button>
        </div>
      </div>
    </article>
  `).join("");
}

function darKudos(id) {
  const hist = obterHistoricoInicial();
  const item = hist.find(t => t.id === id);
  if (!item) return;
  item.curtido = !item.curtido;
  item.kudos = (item.kudos || 0) + (item.curtido ? 1 : -1);
  localStorage.setItem("historico_gps", JSON.stringify(hist));
  renderizarFeed();
}

function enviarComentario(id) {
  const input = document.getElementById(`com-${id}`);
  if (!input || !input.value.trim()) return;
  const hist = obterHistoricoInicial();
  const item = hist.find(t => t.id === id);
  if (!item) return;
  item.comentarios = item.comentarios || [];
  item.comentarios.push({ autor: "Igo Franco", texto: input.value.trim() });
  localStorage.setItem("historico_gps", JSON.stringify(hist));
  renderizarFeed();
}

function marcarAmigoNoTreino(id) {
  const nome = prompt("Digite o nome do amigo que treinou com você (ele ficará marcado neste treino):");
  if (!nome || !nome.trim()) return;
  const hist = obterHistoricoInicial();
  const item = hist.find(t => t.id === id);
  if (!item) return;
  item.amigos = item.amigos || [];
  if (!item.amigos.includes(nome.trim())) item.amigos.push(nome.trim());
  localStorage.setItem("historico_gps", JSON.stringify(hist));
  renderizarFeed();
}

function compartilharRota(titulo, detalhe) {
  const texto = `Confira este treino no Sport Pro Fit: ${titulo} (${detalhe}) — Brasília, DF!`;
  if (navigator.share) {
    navigator.share({ title: "Sport Pro Fit", text: texto }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(texto);
    alert("Link/resumo copiado! Cole no WhatsApp para compartilhar.");
  } else {
    alert(texto);
  }
}

// ==========================================
// 4. DESAFIOS, ROTAS SALVAS E METAS (DIÁRIA / SEMANAL / MENSAL)
// ==========================================
const DESAFIOS_PADRAO = [
  { id: "d1", titulo: "Desafio do mês: 10 dias de atividade", desc: "Faça pelo menos 15 min de atividade por dia.", selo: "10x" },
  { id: "d2", titulo: "100 km de Corrida", desc: "Some 100 km correndo neste mês.", selo: "100 km" },
  { id: "d3", titulo: "200 km de Pedal", desc: "Complete 200 km de ciclismo no mês.", selo: "200 km" }
];

function renderizarDesafios() {
  const container = document.getElementById("lista-desafios");
  if (!container) return;
  const aceitos = JSON.parse(localStorage.getItem("desafios_aceitos") || "[]");
  container.innerHTML = DESAFIOS_PADRAO.map(d => {
    const entrou = aceitos.includes(d.id);
    return `
      <div class="card-desafio">
        <div class="desafio-topo">
          <strong>${d.titulo}</strong>
          <span class="desafio-selo">${d.selo}</span>
        </div>
        <p class="texto-cinza" style="font-size:0.82rem; margin-bottom:10px;">${d.desc}</p>
        <button class="${entrou ? "btn-secundario-mini" : "btn-mini-laranja"}" style="width:100%;" onclick="participarDesafio('${d.id}')">
          ${entrou ? "✓ Participando" : "Participar do desafio"}
        </button>
      </div>
    `;
  }).join("");
}

function participarDesafio(id) {
  let aceitos = JSON.parse(localStorage.getItem("desafios_aceitos") || "[]");
  if (aceitos.includes(id)) aceitos = aceitos.filter(x => x !== id);
  else aceitos.push(id);
  localStorage.setItem("desafios_aceitos", JSON.stringify(aceitos));
  renderizarDesafios();
}

function renderizarRotasSalvas() {
  const el = document.getElementById("lista-rotas-salvas");
  if (!el) return;
  const hist = obterHistoricoInicial().filter(t => t.distanciaKm > 0);
  el.innerHTML = hist.length
    ? hist.map(t => `
        <div class="item-grupo">
          <div><strong>${t.modalidade} (${t.data})</strong><small>${t.distanciaKm} km • ${formatarHMS(t.tempoSeg || 0)}</small></div>
          <button class="btn-secundario-mini" onclick="compartilharRota('${t.modalidade}', '${t.distanciaKm} km')">Enviar</button>
        </div>
      `).join("")
    : `<p class="texto-cinza">Nenhuma rota gravada ainda.</p>`;
}

function obterMetas() {
  return JSON.parse(localStorage.getItem("metas_km") || '{"diaria":5,"semanal":30,"mensal":100}');
}

function carregarValorMetaEdit() {
  const tipo = document.getElementById("tipo-meta-edit")?.value || "mensal";
  const metas = obterMetas();
  const input = document.getElementById("input-meta-km");
  if (input) input.value = metas[tipo];
}

function salvarMeta() {
  const tipo = document.getElementById("tipo-meta-edit")?.value || "mensal";
  const val = parseFloat(document.getElementById("input-meta-km")?.value) || 0;
  if (val <= 0) return;
  const metas = obterMetas();
  metas[tipo] = val;
  localStorage.setItem("metas_km", JSON.stringify(metas));
  atualizarMetaUI();
}

function atualizarMetaUI() {
  const metas = obterMetas();
  const hist = obterHistoricoInicial();
  const hojeStr = new Date().toLocaleDateString("pt-BR");

  const kmHoje = hist
    .filter(t => t.data === hojeStr || t.data === "Hoje")
    .reduce((acc, t) => acc + (t.distanciaKm || 0), 0);

  const kmSemana = hist
    .slice(0, 7)
    .reduce((acc, t) => acc + (t.distanciaKm || 0), 0);

  const kmMes = hist.reduce((acc, t) => acc + (t.distanciaKm || 0), 0);

  const preencherBarra = (tipo, atual, alvo) => {
    const pct = Math.min(100, Math.round((atual / alvo) * 100));
    const barra = document.getElementById(`barra-meta-${tipo}`);
    const texto = document.getElementById(`texto-meta-${tipo}`);
    if (barra) barra.style.width = `${pct}%`;
    if (texto) texto.textContent = `${atual.toFixed(1)} / ${alvo} km (${pct}%)`;
  };

  preencherBarra("diaria", kmHoje, metas.diaria);
  preencherBarra("semanal", kmSemana, metas.semanal);
  preencherBarra("mensal", kmMes, metas.mensal);
  carregarValorMetaEdit();
}

// ==========================================
// 5. EXERCÍCIOS DE MUSCULAÇÃO
// ==========================================
const BANCO_EXERCICIOS = {
  peito: [
    { nome: "Supino Reto com Barra", series: "4 x 8-10", dica: "Escápulas retraídas." },
    { nome: "Supino Inclinado com Halteres", series: "3 x 10-12", dica: "Foco no peitoral superior." },
    { nome: "Crucifixo na Polia", series: "3 x 12-15", dica: "Leve flexão nos cotovelos." },
    { nome: "Voador / Peck Deck", series: "3 x 12-15", dica: "Segure 1s no pico." }
  ],
  biceps: [
    { nome: "Rosca Direta", series: "4 x 8-12", dica: "Sem balançar o tronco." },
    { nome: "Rosca Alternada", series: "3 x 10-12", dica: "Gire o punho na subida." },
    { nome: "Rosca Martelo", series: "3 x 12", dica: "Foco em braquial." }
  ],
  triceps: [
    { nome: "Tríceps Pulley (Corda)", series: "4 x 10-12", dica: "Abra a corda no final." },
    { nome: "Tríceps Testa", series: "3 x 10-12", dica: "Cotovelos fixos." }
  ],
  ombros: [
    { nome: "Desenvolvimento com Halteres", series: "4 x 8-12", dica: "Controle a descida." },
    { nome: "Elevação Lateral", series: "4 x 12-15", dica: "Até a linha dos ombros." }
  ],
  costas: [
    { nome: "Puxada Frontal", series: "4 x 8-12", dica: "Postura ereta." },
    { nome: "Remada Curvada", series: "4 x 8-10", dica: "Aproxime as escápulas." }
  ],
  pernas: [
    { nome: "Agachamento Livre", series: "4 x 8-10", dica: "Core firme." },
    { nome: "Leg Press 45°", series: "4 x 10-12", dica: "Não trave os joelhos." },
    { nome: "Cadeira Extensora", series: "3 x 12-15", dica: "Segure 1s no topo." }
  ],
  core: [
    { nome: "Prancha Isométrica", series: "3 x 45-60s", dica: "Corpo alinhado." },
    { nome: "Abdominal Infra", series: "3 x 12-15", dica: "Desça com controle." }
  ]
};

function renderizarExerciciosSessao(grupos) {
  const container = document.getElementById("lista-exercicios");
  if (!container) return;
  let html = "";
  grupos.forEach(grupo => {
    const lista = BANCO_EXERCICIOS[grupo] || [];
    const nomeGrupo = grupo.charAt(0).toUpperCase() + grupo.slice(1);
    const principais = lista.slice(0, 2);
    const extras = lista.slice(2);
    html += `<h4 style="margin:8px 0 6px; color:var(--cor-laranja);">${nomeGrupo}</h4>`;
    html += principais.map((ex, i) => cardExercicioHTML(ex, grupo, i)).join("");
    if (extras.length > 0) {
      html += `
        <details class="exercicios-extras">
          <summary><span>Ver mais ${extras.length} de ${nomeGrupo}</span><span class="seta-expandir">▼</span></summary>
          ${extras.map((ex, idx) => cardExercicioHTML(ex, grupo, idx + 2)).join("")}
        </details>
      `;
    }
  });
  container.innerHTML = html;
}

function cardExercicioHTML(ex, grupo, i) {
  const chave = `carga_${grupo}_${i}`;
  const carga = localStorage.getItem(chave) || "";
  return `
    <div class="card-exercicio">
      <h4>${ex.nome}</h4>
      <p><strong>Séries:</strong> ${ex.series}</p>
      <div class="dica">💡 ${ex.dica}</div>
      <div class="controle-carga">
        <label style="font-size:0.78rem;">Carga (kg):</label>
        <input type="number" id="in-${chave}" value="${carga}" placeholder="20">
        <button onclick="localStorage.setItem('${chave}', document.getElementById('in-${chave}').value); this.textContent='OK!'">Salvar</button>
      </div>
    </div>
  `;
}

// ==========================================
// 6. GPS E MAPAS (LEAFLET)
// ==========================================
let mapa = null, mapaExplorar = null, polylineRota = null, marcadorPosicao = null;
let coordsRota = [], watchId = null, simInterval = null, distanciaKm = 0;

function inicializarMapaExplorar() {
  const div = document.getElementById("mapa-explorar");
  if (!div || typeof L === "undefined") return;
  if (!mapaExplorar) {
    mapaExplorar = L.map("mapa-explorar").setView([-15.838, -48.027], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(mapaExplorar);
  } else { mapaExplorar.invalidateSize(); }
}

function inicializarMapaGPS() {
  const div = document.getElementById("mapa-gps");
  if (!div || typeof L === "undefined") return;
  if (!mapa) {
    mapa = L.map("mapa-gps").setView([-15.838, -48.027], 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(mapa);
    polylineRota = L.polyline([], { color: "#fc4c02", weight: 5 }).addTo(mapa);
  } else { mapa.invalidateSize(); }
}

function atualizarMetricasGPS() {
  const elDist = document.getElementById("gps-distancia");
  const elPace = document.getElementById("gps-pace");
  const elLabel = document.getElementById("label-ritmo");
  if (!elDist || !elPace) return;
  if (modalidadeSelecionada === "Natação") {
    const m = Math.round(distanciaKm * 1000);
    elDist.textContent = `${m} m`;
    elLabel.textContent = "Ritmo /100m";
    const p = m > 0 ? Math.round(sessaoSegundos / (m / 100)) : 0;
    elPace.textContent = `${Math.floor(p / 60)}:${String(p % 60).padStart(2, "0")}`;
  } else {
    elDist.textContent = `${distanciaKm.toFixed(2)} km`;
    elLabel.textContent = modalidadeSelecionada === "Ciclismo" ? "Vel. Méd" : "Pace";
    if (modalidadeSelecionada === "Ciclismo") {
      const v = sessaoSegundos > 0 ? (distanciaKm / (sessaoSegundos / 3600)) : 0;
      elPace.textContent = `${v.toFixed(1)} km/h`;
    } else {
      const p = distanciaKm > 0 ? Math.round(sessaoSegundos / distanciaKm) : 0;
      elPace.textContent = `${Math.floor(p / 60)}:${String(p % 60).padStart(2, "0")} /km`;
    }
  }
}

function iniciarGPS() {
  const status = document.getElementById("gps-status");
  if (!navigator.geolocation) { if (status) status.textContent = "GPS não suportado."; return; }
  coordsRota = []; distanciaKm = 0;
  if (polylineRota) polylineRota.setLatLngs([]);
  watchId = navigator.geolocation.watchPosition(
    pos => {
      const { latitude: lat, longitude: lng } = pos.coords;
      if (coordsRota.length > 0) {
        const ant = coordsRota[coordsRota.length - 1];
        const t = calcularDistanciaKm(ant[0], ant[1], lat, lng);
        if (t >= 0.003) { distanciaKm += t; coordsRota.push([lat, lng]); }
      } else { coordsRota.push([lat, lng]); }
      if (mapa) {
        if (!marcadorPosicao) marcadorPosicao = L.circleMarker([lat, lng], { radius: 7, color: "#fff", weight: 2, fillColor: "#fc4c02", fillOpacity: 1 }).addTo(mapa);
        else marcadorPosicao.setLatLng([lat, lng]);
        polylineRota.setLatLngs(coordsRota);
        mapa.setView([lat, lng], 16);
      }
      if (status) status.textContent = `GPS ativo (${coordsRota.length} pts)`;
    },
    () => { if (status) status.textContent = "Ative a permissão de localização no navegador."; },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
  );
}

function simularTreino() {
  pararGPS();
  coordsRota = [[-15.838, -48.027]];
  distanciaKm = 0;
  const status = document.getElementById("gps-status");
  if (status) status.textContent = "Simulando percurso...";
  simInterval = setInterval(() => {
    if (sessaoPausada) return;
    const ant = coordsRota[coordsRota.length - 1];
    const nLat = ant[0] + 0.00045, nLng = ant[1] + 0.00035;
    distanciaKm += calcularDistanciaKm(ant[0], ant[1], nLat, nLng);
    coordsRota.push([nLat, nLng]);
    if (polylineRota && mapa) { polylineRota.setLatLngs(coordsRota); mapa.setView([nLat, nLng], 15); }
  }, 1000);
}

function pararGPS() {
  if (watchId !== null) navigator.geolocation.clearWatch(watchId);
  watchId = null; clearInterval(simInterval);
}

function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ==========================================
// 7. PERFIL E REGISTRO SEMANAL
// ==========================================
function atualizarPerfil() {
  const hist = obterHistoricoInicial();
  const totalKm = hist.reduce((acc, t) => acc + (t.distanciaKm || 0), 0);
  const elStats = document.getElementById("perfil-stats-resumo");
  if (elStats) elStats.innerHTML = `<div><strong>${hist.length}</strong><small>Treinos</small></div><div><strong>${totalKm.toFixed(1)} km</strong><small>Distância</small></div>`;

  const dias = ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"];
  const reg = document.getElementById("registro-semanal");
  if (reg) {
    reg.innerHTML = dias.map((d, idx) => {
      const fez = idx < Math.min(7, hist.length);
      const t = fez ? hist[idx] : null;
      return `
        <div class="dia-col">
          <span>${d}</span>
          <div class="bolinha-treino ${fez ? "fez" : ""}">${fez ? (t.distanciaKm ? t.distanciaKm + "k" : "✓") : "-"}</div>
        </div>
      `;
    }).join("");
  }

  const lista = document.getElementById("lista-historico");
  if (lista) {
    lista.innerHTML = hist.map(t => `
      <div class="ultimo-treino">
        <span>${t.data} • <strong>${t.modalidade}</strong> ${t.amigos?.length ? `(+${t.amigos.join(", ")})` : ""}</span>
        <strong>${formatarHMS(t.tempoSeg || 0)}</strong>
      </div>
    `).join("");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarFeed();
});