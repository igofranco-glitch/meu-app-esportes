// ==========================================
// 0. HELPER DE ÍCONES LUCIDE E CATEGORIAS
// ==========================================
function atualizarIcones() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

const CATEGORIAS_ESPORTES = [
  {
    titulo: "Esportes praticados com os pés",
    itens: [
      {
        nome: "Corrida", icone: "footprints", tipo: "gps",
        subtipos: [
          { nome: "Corrida ao ar livre", tipo: "gps" },
          { nome: "Corrida em esteira", tipo: "forca" },
          { nome: "Corrida em pista", tipo: "gps" },
          { nome: "Tiros / Intervalado", tipo: "gps" },
          { nome: "Corrida de prova", tipo: "gps" }
        ]
      },
      {
        nome: "Trail run", icone: "mountain", tipo: "gps",
        subtipos: [
          { nome: "Trail run em montanha", tipo: "gps" },
          { nome: "Trail run em parque/terra", tipo: "gps" }
        ]
      },
      {
        nome: "Caminhada", icone: "compass", tipo: "gps",
        subtipos: [
          { nome: "Caminhada ao ar livre", tipo: "gps" },
          { nome: "Caminhada em esteira", tipo: "forca" },
          { nome: "Caminhada com cachorro", tipo: "gps" },
          { nome: "Caminhada rápida (Power Walk)", tipo: "gps" }
        ]
      },
      {
        nome: "Trilha", icone: "trees", tipo: "gps",
        subtipos: [
          { nome: "Trilha leve", tipo: "gps" },
          { nome: "Trilha moderada/pesada", tipo: "gps" },
          { nome: "Trekking com mochila", tipo: "gps" }
        ]
      }
    ]
  },
  {
    titulo: "Esportes de ciclismo",
    itens: [
      {
        nome: "Pedalada", icone: "bike", tipo: "gps",
        subtipos: [
          { nome: "Pedalada ao ar livre (Estrada)", tipo: "gps" },
          { nome: "Pedalada urbana", tipo: "gps" },
          { nome: "Bicicleta ergométrica / Spinning", tipo: "forca" },
          { nome: "Rolo de treino (Indoor)", tipo: "forca" }
        ]
      },
      {
        nome: "Pedalada de mountain bike", icone: "mountain-snow", tipo: "gps",
        subtipos: [
          { nome: "MTB Trilha (XC)", tipo: "gps" },
          { nome: "MTB Enduro / Downhill", tipo: "gps" },
          { nome: "MTB Estradão", tipo: "gps" }
        ]
      },
      { nome: "Pedalada em Gravel bike", icone: "route", tipo: "gps" },
      { nome: "Pedalada de bicicleta elétrica", icone: "zap", tipo: "gps" },
      { nome: "Pedalada em mountain bike elétrica", icone: "battery-charging", tipo: "gps" },
      { nome: "Handbike", icone: "gauge", tipo: "gps" },
      { nome: "Velomobile", icone: "car-front", tipo: "gps" }
    ]
  },
  {
    titulo: "Musculação",
    itens: [
      {
        nome: "Musculação", icone: "dumbbell", tipo: "forca",
        subtipos: [
          { nome: "Musculação (Hipertrofia)", tipo: "forca" },
          { nome: "Musculação (Força)", tipo: "forca" },
          { nome: "Treino Funcional", tipo: "forca" },
          { nome: "Calistenia / Peso do corpo", tipo: "forca" }
        ]
      },
      { nome: "Treino", icone: "activity", tipo: "forca" },
      { nome: "Hybrid Racing", icone: "flame", tipo: "forca", novidade: true },
      {
        nome: "Treino HIIT", icone: "timer", tipo: "forca",
        subtipos: [
          { nome: "HIIT na esteira/bike", tipo: "forca" },
          { nome: "HIIT em circuito / Tabata", tipo: "forca" }
        ]
      },
      { nome: "Crossfit", icone: "zap", tipo: "forca" },
      { nome: "Fisioterapia", icone: "heart-pulse", tipo: "forca" }
    ]
  },
  {
    titulo: "Esportes com raquete",
    itens: [
      {
        nome: "Tênis", icone: "circle-dot", tipo: "gps",
        subtipos: [
          { nome: "Tênis (Quadra aberta)", tipo: "gps" },
          { nome: "Tênis (Quadra coberta)", tipo: "forca" }
        ]
      },
      { nome: "Padel", icone: "target", tipo: "gps" },
      { nome: "Pickleball", icone: "disc", tipo: "gps" },
      { nome: "Raquetebol", icone: "circle", tipo: "forca" },
      { nome: "Squash", icone: "circle-dashed", tipo: "forca" },
      { nome: "Badminton", icone: "feather", tipo: "forca" },
      { nome: "Tênis de mesa", icone: "disc-2", tipo: "forca" }
    ]
  },
  {
    titulo: "Esportes aquáticos",
    itens: [
      {
        nome: "Natação", icone: "waves", tipo: "gps",
        subtipos: [
          { nome: "Natação em piscina", tipo: "forca" },
          { nome: "Natação em águas abertas", tipo: "gps" }
        ]
      },
      { nome: "Surfe", icone: "wind", tipo: "gps" },
      { nome: "Stand Up Paddle", icone: "navigation", tipo: "gps" },
      { nome: "Windsurf", icone: "sailboat", tipo: "gps" },
      { nome: "Kitesurf", icone: "wind", tipo: "gps" },
      { nome: "Caiaque", icone: "ship", tipo: "gps" },
      {
        nome: "Remo", icone: "anchor", tipo: "gps",
        subtipos: [
          { nome: "Remo na água", tipo: "gps" },
          { nome: "Remo seco (Indoor)", tipo: "forca" }
        ]
      },
      { nome: "Canoa", icone: "waves", tipo: "gps" },
      { nome: "Vela", icone: "sailboat", tipo: "gps" }
    ]
  },
  {
    titulo: "Esportes de inverno",
    itens: [
      { nome: "Patinação no gelo", icone: "snowflake", tipo: "gps" },
      { nome: "Esqui alpino", icone: "mountain-snow", tipo: "gps" },
      { nome: "Esqui nórdico", icone: "snowflake", tipo: "gps" },
      { nome: "Esqui nórdico no estilo patinação", icone: "wind", tipo: "gps" },
      { nome: "Esqui nórdico clássico", icone: "compass", tipo: "gps" },
      { nome: "Esqui fora de pista", icone: "mountain", tipo: "gps" },
      { nome: "Snowboard", icone: "cloud-snow", tipo: "gps" },
      { nome: "Raquete de neve", icone: "footprints", tipo: "gps" }
    ]
  },
  {
    titulo: "Esportes coletivos",
    itens: [
      {
        nome: "Futebol", icone: "shield", tipo: "gps",
        subtipos: [
          { nome: "Futebol de campo", tipo: "gps" },
          { nome: "Futebol society", tipo: "gps" },
          { nome: "Futsal (Indoor)", tipo: "forca" }
        ]
      },
      {
        nome: "Basquete", icone: "dribbble", tipo: "gps",
        subtipos: [
          { nome: "Basquete ao ar livre", tipo: "gps" },
          { nome: "Basquete em quadra coberta", tipo: "forca" }
        ]
      },
      {
        nome: "Vôlei", icone: "volleyball", tipo: "forca",
        subtipos: [
          { nome: "Vôlei de quadra", tipo: "forca" },
          { nome: "Vôlei de praia / Areia", tipo: "gps" }
        ]
      },
      { nome: "Críquete", icone: "target", tipo: "gps" }
    ]
  },
  {
    titulo: "Outros esportes",
    itens: [
      { nome: "Patinação inline", icone: "zap", tipo: "gps" },
      { nome: "Esqui de rodas", icone: "route", tipo: "gps" },
      {
        nome: "Escalada em rochas", icone: "mountain", tipo: "forca",
        subtipos: [
          { nome: "Escalada indoor / Boulder", tipo: "forca" },
          { nome: "Escalada ao ar livre", tipo: "gps" }
        ]
      },
      { nome: "Elíptico", icone: "refresh-cw", tipo: "forca" },
      { nome: "Simulador de escada", icone: "bar-chart-3", tipo: "forca" },
      { nome: "Ioga", icone: "sparkles", tipo: "forca" },
      { nome: "Dança", icone: "music", tipo: "forca" },
      { nome: "Skate", icone: "arrow-up-right", tipo: "gps" },
      { nome: "Golfe", icone: "flag", tipo: "gps" },
      { nome: "Pilates", icone: "activity", tipo: "forca" }
    ]
  }
];

let categoriaAberta = null;

function isModalidadeForca(nome) {
  for (const cat of CATEGORIAS_ESPORTES) {
    for (const item of cat.itens) {
      if (item.nome === nome) return item.tipo === "forca";
      if (item.subtipos) {
        const sub = item.subtipos.find(s => s.nome === nome);
        if (sub) return sub.tipo === "forca";
      }
    }
  }
  const n = (nome || "").toLowerCase();
  return n.includes("esteira") || n.includes("indoor") || n.includes("ergométrica") || n.includes("piscina") || n.includes("musculação");
}

function isModalidadeCiclismo(nome) {
  const n = (nome || "").toLowerCase();
  return n.includes("pedal") || n.includes("bike") || n.includes("cicl") || n.includes("velomobile") || n.includes("spinning");
}

function isModalidadeAutoPause(nome) {
  const n = (nome || "").toLowerCase();
  if (n.includes("esteira") || n.includes("indoor") || n.includes("ergométrica") || n.includes("spinning") || n.includes("rolo")) return false;
  return n.includes("corrida") || n.includes("trail") || n.includes("caminhada") || n.includes("trilha") || isModalidadeCiclismo(nome);
}

function renderizarCategoriasModalidades(filtro = "") {
  const container = document.getElementById("lista-categorias-modalidades");
  if (!container) return;
  const termo = filtro.trim().toLowerCase();

  let html = "";
  CATEGORIAS_ESPORTES.forEach(cat => {
    const filtrados = termo
      ? cat.itens.filter(i =>
          i.nome.toLowerCase().includes(termo) ||
          cat.titulo.toLowerCase().includes(termo) ||
          (i.subtipos && i.subtipos.some(s => s.nome.toLowerCase().includes(termo)))
        )
      : cat.itens;

    if (filtrados.length === 0) return;

    html += `<div class="categoria-titulo">${cat.titulo}</div>`;
    html += `<div class="grade-categoria">`;
    html += filtrados.map(item => {
      const temSub = Array.isArray(item.subtipos) && item.subtipos.length > 0;
      const aberto = temSub && (categoriaAberta === item.nome || (termo && item.subtipos.some(s => s.nome.toLowerCase().includes(termo))));
      const selPai = item.nome === modalidadeSelecionada || (temSub && item.subtipos.some(s => s.nome === modalidadeSelecionada));
      const badge = item.novidade ? `<span class="badge-novidade">NOVIDADE</span>` : "";
      const nomeEscapado = item.nome.replace(/'/g, "\\'");

      let subHtml = "";
      if (aberto) {
        subHtml = `<div class="subopcoes-lista">` + item.subtipos.map(sub => {
          const subSel = sub.nome === modalidadeSelecionada ? "selecionada" : "";
          const subEsc = sub.nome.replace(/'/g, "\\'");
          return `<button type="button" class="btn-subopcao ${subSel}" onclick="selecionarSubModalidade('${subEsc}')">${sub.nome}</button>`;
        }).join("") + `</div>`;
      }

      return `
        <div class="card-modalidade-wrap ${aberto ? "aberto" : ""}">
          <button type="button" class="card-modalidade-compacto ${selPai ? "selecionada" : ""}" onclick="clicarModalidade('${nomeEscapado}', ${temSub})">
            <span class="icone-mod"><i data-lucide="${item.icone}"></i></span>
            <strong>${item.nome}${badge}</strong>
            ${temSub ? `<span class="seta-sub">▼</span>` : ""}
          </button>
          ${subHtml}
        </div>
      `;
    }).join("");
    html += `</div>`;
  });

  container.innerHTML = html || `<p class="texto-cinza" style="text-align:center; padding:16px;">Nenhuma modalidade encontrada.</p>`;
  atualizarIcones();
}

function clicarModalidade(nome, temSub) {
  if (temSub) {
    categoriaAberta = categoriaAberta === nome ? null : nome;
  } else {
    categoriaAberta = null;
  }
  modalidadeSelecionada = nome;
  const label = document.getElementById("label-modalidade-selecionada");
  if (label) label.textContent = nome;
  renderizarCategoriasModalidades(document.getElementById("busca-modalidade")?.value || "");
}

function selecionarSubModalidade(subNome) {
  modalidadeSelecionada = subNome;
  const label = document.getElementById("label-modalidade-selecionada");
  if (label) label.textContent = subNome;
  renderizarCategoriasModalidades(document.getElementById("busca-modalidade")?.value || "");
}

function filtrarModalidades(texto) {
  renderizarCategoriasModalidades(texto);
}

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
  if (tela === "voce") {
    atualizarPerfil();
    renderizarAppsParceiros();
  }
  if (tela === "inicio") renderizarFeed();
  if (tela === "treino") renderizarCategoriasModalidades(document.getElementById("busca-modalidade")?.value || "");
  atualizarIcones();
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
  atualizarIcones();
}

function voltarParaInicio() {
  document.getElementById("treino-escolha").style.display = "block";
  document.getElementById("treino-ativo").style.display = "none";
  document.getElementById("treino-resumo").style.display = "none";
  navegar("inicio");
}

function iniciarSugestao(modalidade) {
  modalidadeSelecionada = modalidade;
  navegar("treino");
  const label = document.getElementById("label-modalidade-selecionada");
  if (label) label.textContent = modalidade;
}

// ==========================================
// 2. ESCOLHA, WAKE LOCK, AUTO-PAUSE E FINALIZAÇÃO
// ==========================================
let modalidadeSelecionada = "Musculação";
let gruposSelecionados = [];
let sessaoInterval = null;
let sessaoSegundos = 0;
let sessaoPausada = false;
let autoPausado = false;
let ultimoMovimentoMs = 0;
let ultimoTreinoId = null;
let wakeLockRef = null;

async function ativarWakeLock() {
  try {
    if ("wakeLock" in navigator) {
      wakeLockRef = await navigator.wakeLock.request("screen");
    }
  } catch (e) {}
}

function desativarWakeLock() {
  try {
    if (wakeLockRef) {
      wakeLockRef.release();
      wakeLockRef = null;
    }
  } catch (e) {}
}

function formatarHMS(seg) {
  const h = String(Math.floor(seg / 3600)).padStart(2, "0");
  const m = String(Math.floor((seg % 3600) / 60)).padStart(2, "0");
  const s = String(seg % 60).padStart(2, "0");
  return `${h}:${m}:${s}`;
}

function iniciarSessaoTreino() {
  document.getElementById("treino-escolha").style.display = "none";
  document.getElementById("treino-resumo").style.display = "none";
  document.getElementById("treino-ativo").style.display = "block";
  document.getElementById("ativo-titulo-tipo").textContent = modalidadeSelecionada;

  clearInterval(sessaoInterval);
  sessaoSegundos = 0;
  sessaoPausada = false;
  autoPausado = false;
  ultimoMovimentoMs = Date.now();
  gruposSelecionados = [];

  const btnPausar = document.getElementById("btn-pausar-treino");
  if (btnPausar) btnPausar.innerHTML = `<i data-lucide="pause"></i> Pausar`;
  document.getElementById("ativo-cronometro").textContent = "00:00:00";

  ativarWakeLock();

  sessaoInterval = setInterval(() => {
    const usaAutoPause = isModalidadeAutoPause(modalidadeSelecionada);

    if (usaAutoPause && !sessaoPausada && coordsRota.length > 0) {
      const paradoSeg = (Date.now() - ultimoMovimentoMs) / 1000;
      const statusEl = document.getElementById("gps-status");
      if (paradoSeg >= 15 && !autoPausado) {
        autoPausado = true;
        if (statusEl) statusEl.textContent = "Auto-pausa: parado há 15s (retoma ao se mover)";
      }
    }

    if (!sessaoPausada && !autoPausado) {
      sessaoSegundos++;
      document.getElementById("ativo-cronometro").textContent = formatarHMS(sessaoSegundos);
      atualizarMetricasGPS();
    }
  }, 1000);

  const isForca = isModalidadeForca(modalidadeSelecionada);
  document.getElementById("ativo-lista-exercicios-box").style.display = isForca ? "block" : "none";
  document.getElementById("ativo-metricas-gps").style.display = isForca ? "none" : "flex";
  document.getElementById("ativo-mapa-container").style.display = isForca ? "none" : "block";

  if (isForca) {
    renderizarExerciciosSessao(["peito", "costas", "biceps", "triceps", "ombros", "pernas", "core"]);
  } else {
    setTimeout(() => {
      inicializarMapaGPS();
      iniciarGPS();
    }, 150);
  }
  atualizarIcones();
}

function pausarOuRetomarTreino() {
  sessaoPausada = !sessaoPausada;
  if (!sessaoPausada) {
    autoPausado = false;
    ultimoMovimentoMs = Date.now();
  }
  const btnPausar = document.getElementById("btn-pausar-treino");
  if (btnPausar) {
    btnPausar.innerHTML = sessaoPausada
      ? `<i data-lucide="play"></i> Retomar`
      : `<i data-lucide="pause"></i> Pausar`;
  }
  atualizarIcones();
}

function finalizarSessaoTreino() {
  clearInterval(sessaoInterval);
  pararGPS();
  desativarWakeLock();
  desconectarSensorCardiaco();

  const isForca = isModalidadeForca(modalidadeSelecionada);
  const amigoInput = document.getElementById("input-amigo-treino")?.value.trim();
  const amigos = amigoInput ? [amigoInput] : [];
  ultimoTreinoId = Date.now();

  const historico = obterHistoricoInicial();
  historico.unshift({
    id: ultimoTreinoId,
    data: new Date().toLocaleDateString("pt-BR"),
    hora: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    modalidade: modalidadeSelecionada,
    distanciaKm: isForca ? 0 : Number(distanciaKm.toFixed(2)),
    tempoSeg: sessaoSegundos,
    grupos: [],
    rota: isForca ? [] : [...coordsRota],
    amigos,
    kudos: 0,
    curtido: false,
    comentarios: []
  });
  localStorage.setItem("historico_gps", JSON.stringify(historico));
  if (document.getElementById("input-amigo-treino")) {
    document.getElementById("input-amigo-treino").value = "";
  }

  document.getElementById("treino-ativo").style.display = "none";
  document.getElementById("treino-resumo").style.display = "block";
  document.getElementById("resumo-tipo").textContent = modalidadeSelecionada;
  document.getElementById("resumo-tempo-dist").textContent = isForca
    ? `Duração: ${formatarHMS(sessaoSegundos)}`
    : `Duração: ${formatarHMS(sessaoSegundos)} • Distância: ${modalidadeSelecionada.includes("Natação") ? Math.round(distanciaKm * 1000) + " m" : distanciaKm.toFixed(2) + " km"}`;
  document.getElementById("resumo-amigos").textContent = amigos.length ? `Marcado com: ${amigos.join(", ")}` : "";

  const btnRelive = document.getElementById("btn-resumo-relive");
  if (btnRelive) btnRelive.style.display = isForca ? "none" : "inline-flex";

  const boxResumoMapa = document.getElementById("resumo-mapa-muscular");
  const seletorResumo = document.getElementById("resumo-seletor-musculos");
  if (isForca) {
    if (boxResumoMapa) boxResumoMapa.style.display = "block";
    if (seletorResumo) seletorResumo.style.display = "block";
    document.querySelectorAll("#chips-resumo-musculos .chip-musculo").forEach(c => c.classList.remove("ativo"));
    document.querySelectorAll("#resumo-mapa-muscular svg .musculo").forEach(el => el.classList.remove("ativo"));
    const legenda = document.getElementById("resumo-legenda-musculos");
    if (legenda) legenda.textContent = "Selecione os músculos trabalhados abaixo (opcional) e toque em Salvar.";
  } else {
    if (boxResumoMapa) boxResumoMapa.style.display = "none";
    if (seletorResumo) seletorResumo.style.display = "none";
  }
  atualizarIcones();
}

function toggleChipResumo(chip) {
  const grupo = chip.getAttribute("data-grupo");
  chip.classList.toggle("ativo");
  if (chip.classList.contains("ativo")) {
    if (!gruposSelecionados.includes(grupo)) gruposSelecionados.push(grupo);
  } else {
    gruposSelecionados = gruposSelecionados.filter(g => g !== grupo);
  }
  atualizarMapaResumoMuscular();
}

function atualizarMapaResumoMuscular() {
  document.querySelectorAll("#resumo-mapa-muscular svg .musculo").forEach(el => el.classList.remove("ativo"));
  gruposSelecionados.forEach(g => {
    document.querySelectorAll(`#resumo-mapa-muscular svg .musc-${g}`).forEach(el => el.classList.add("ativo"));
  });
  const nomes = { peito: "Peito", costas: "Costas", biceps: "Bíceps", triceps: "Tríceps", ombros: "Ombros", pernas: "Pernas", core: "Core" };
  const legenda = document.getElementById("resumo-legenda-musculos");
  if (legenda) {
    legenda.textContent = gruposSelecionados.length
      ? "Trabalhados: " + gruposSelecionados.map(g => nomes[g] || g).join(", ")
      : "Nenhum músculo selecionado ainda.";
  }
}

function salvarMusculosDoResumo() {
  if (!ultimoTreinoId) return;
  const hist = obterHistoricoInicial();
  const item = hist.find(t => t.id === ultimoTreinoId);
  if (item) {
    item.grupos = [...gruposSelecionados];
    localStorage.setItem("historico_gps", JSON.stringify(hist));
    alert("Músculos salvos no treino!");
  }
}

// ==========================================
// 3. BLUETOOTH CARDÍACO (BLE) E IMPORTAÇÃO .GPX
// ==========================================
let bleDevice = null;

async function conectarSensorCardiaco() {
  if (!navigator.bluetooth) {
    alert("Bluetooth Web não suportado neste navegador. Use Chrome ou Edge no Android (ou computador). No iPhone, use a importação de arquivo .GPX.");
    return;
  }
  try {
    const device = await navigator.bluetooth.requestDevice({
      filters: [{ services: ["heart_rate"] }]
    });
    bleDevice = device;
    const server = await device.gatt.connect();
    const service = await server.getPrimaryService("heart_rate");
    const characteristic = await service.getCharacteristic("heart_rate_measurement");

    await characteristic.startNotifications();
    characteristic.addEventListener("characteristicvaluechanged", event => {
      const data = event.target.value;
      const flags = data.getUint8(0);
      const is16Bit = flags & 0x1;
      const bpm = is16Bit ? data.getUint16(1, true) : data.getUint8(1);
      const el = document.getElementById("bpm-ao-vivo");
      if (el) el.textContent = `${bpm} BPM`;
    });

    const btnBle = document.getElementById("btn-conectar-ble");
    if (btnBle) {
      btnBle.classList.add("btn-ble-conectado");
      btnBle.innerHTML = `<i data-lucide="bluetooth-connected"></i> ${device.name || "Conectado"}`;
      atualizarIcones();
    }
    alert(`Sensor conectado: ${device.name || "Monitor Cardíaco"}`);
  } catch (err) {
    console.log("Conexão Bluetooth cancelada ou falhou:", err);
  }
}

function desconectarSensorCardiaco() {
  try {
    if (bleDevice && bleDevice.gatt && bleDevice.gatt.connected) {
      bleDevice.gatt.disconnect();
    }
  } catch (e) {}
  bleDevice = null;
  const el = document.getElementById("bpm-ao-vivo");
  if (el) el.textContent = "-- BPM";
  const btnBle = document.getElementById("btn-conectar-ble");
  if (btnBle) {
    btnBle.classList.remove("btn-ble-conectado");
    btnBle.innerHTML = `<i data-lucide="bluetooth"></i> Conectar Sensor`;
  }
}

function acionarImportacaoGPX() {
  const input = document.getElementById("input-importar-gpx");
  if (input) {
    input.value = "";
    input.click();
  }
}

function importarArquivoGPX(event) {
  const file = event.target.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    try {
      const xmlText = e.target.result;
      const parser = new DOMParser();
      const xmlDoc = parser.parseFromString(xmlText, "application/xml");
      const trkpts = Array.from(xmlDoc.getElementsByTagName("trkpt"));

      if (trkpts.length < 2) {
        alert("Arquivo GPX inválido ou sem pontos de GPS suficientes.");
        return;
      }

      const rota = [];
      let distTotal = 0;
      let tInicio = null;
      let tFim = null;

      trkpts.forEach((pt, idx) => {
        const lat = parseFloat(pt.getAttribute("lat"));
        const lon = parseFloat(pt.getAttribute("lon"));
        if (isNaN(lat) || isNaN(lon)) return;

        if (rota.length > 0) {
          const ant = rota[rota.length - 1];
          distTotal += calcularDistanciaKm(ant[0], ant[1], lat, lon);
        }
        rota.push([lat, lon]);

        const timeEl = pt.getElementsByTagName("time")[0];
        if (timeEl && timeEl.textContent) {
          const ts = Date.parse(timeEl.textContent);
          if (!isNaN(ts)) {
            if (idx === 0 || tInicio === null) tInicio = ts;
            tFim = ts;
          }
        }
      });

      const tempoSeg = (tInicio && tFim && tFim > tInicio)
        ? Math.round((tFim - tInicio) / 1000)
        : 0;

      const nomeTrack = xmlDoc.getElementsByTagName("name")[0]?.textContent?.trim();
      const modalidade = nomeTrack || "Corrida (GPX)";
      const dataStr = tInicio
        ? new Date(tInicio).toLocaleDateString("pt-BR")
        : new Date().toLocaleDateString("pt-BR");
      const horaStr = tInicio
        ? new Date(tInicio).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
        : new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

      const hist = obterHistoricoInicial();
      hist.unshift({
        id: Date.now(),
        data: dataStr,
        hora: horaStr,
        modalidade,
        distanciaKm: Number(distTotal.toFixed(2)),
        tempoSeg,
        grupos: [],
        rota,
        amigos: [],
        kudos: 0,
        curtido: false,
        comentarios: []
      });
      localStorage.setItem("historico_gps", JSON.stringify(hist));

      renderizarFeed();
      atualizarPerfil();
      atualizarMetaUI();
      alert(`GPX importado com sucesso! ${distTotal.toFixed(2)} km • ${formatarHMS(tempoSeg)}`);
      navegar("inicio");
    } catch (err) {
      alert("Erro ao ler o arquivo GPX. Verifique se é um arquivo .gpx válido.");
    }
  };
  reader.readAsText(file);
}

// ==========================================
// 4. FEED INTERATIVO (COM EDITAR E EXCLUIR)
// ==========================================
function obterHistoricoInicial() {
  try {
    const salvo = localStorage.getItem("historico_gps");
    if (salvo === null) return [];
    const parsed = JSON.parse(salvo);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function deletarTreino(id) {
  if (!confirm("Tem certeza que deseja excluir este treino?")) return;
  const hist = obterHistoricoInicial().filter(t => t.id !== id);
  localStorage.setItem("historico_gps", JSON.stringify(hist));
  renderizarFeed();
  renderizarRotasSalvas();
  atualizarPerfil();
  atualizarMetaUI();
}

function editarTreino(id) {
  const hist = obterHistoricoInicial();
  const item = hist.find(t => t.id === id);
  if (!item) return;

  const novaMod = prompt("Modalidade:", item.modalidade || "Corrida");
  if (novaMod === null) return;
  item.modalidade = novaMod.trim() || item.modalidade;

  if (!isModalidadeForca(item.modalidade)) {
    const novaDist = prompt("Distância (em km):", String(item.distanciaKm ?? 0));
    if (novaDist !== null) {
      const num = parseFloat(novaDist.replace(",", "."));
      if (!isNaN(num) && num >= 0) item.distanciaKm = Number(num.toFixed(2));
    }
  } else {
    item.distanciaKm = 0;
  }

  const novoTempo = prompt("Tempo no formato HH:MM:SS (ex: 00:45:00):", formatarHMS(item.tempoSeg || 0));
  if (novoTempo !== null) {
    const partes = novoTempo.trim().split(":").map(Number);
    if (partes.length === 3 && partes.every(n => !isNaN(n) && n >= 0)) {
      item.tempoSeg = partes[0] * 3600 + partes[1] * 60 + partes[2];
    }
  }

  const novosAmigos = prompt("Atletas que treinaram com você (separe por vírgula ou deixe vazio):", (item.amigos || []).join(", "));
  if (novosAmigos !== null) {
    item.amigos = novosAmigos
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
  }

  localStorage.setItem("historico_gps", JSON.stringify(hist));
  renderizarFeed();
  renderizarRotasSalvas();
  atualizarPerfil();
  atualizarMetaUI();
}

function renderizarFeed() {
  const feed = document.getElementById("feed-atividades");
  if (!feed) return;
  const hist = obterHistoricoInicial();

  if (hist.length === 0) {
    feed.innerHTML = `<div class="card-feed" style="text-align:center;"><p class="texto-cinza">Nenhuma atividade gravada ainda. Toque em <strong>Treino</strong> para começar!</p></div>`;
    return;
  }

  feed.innerHTML = hist.map(t => {
    const isForca = isModalidadeForca(t.modalidade);
    const amigosHtml = (t.amigos && t.amigos.length)
      ? `<div class="feed-amigos"><i data-lucide="users"></i> Treinou com ${t.amigos.join(", ")}</div>`
      : "";
    const titulo = `Treino de ${t.modalidade}`;
    const labelStat1 = isForca ? "Músculos" : "Distância";
    const valorStat1 = isForca ? `${(t.grupos?.length || 0)} grp` : `${t.distanciaKm} km`;
    const classeCurtido = t.curtido ? "curtido" : "";
    const textoCurtido = t.curtido ? "Curtido" : "Kudos";
    const btnVideo = isForca
      ? ""
      : `<button class="btn-acao-social" onclick="abrirModalRelive(${t.id})"><i data-lucide="film"></i> Vídeo</button>`;
    const detalheShare = t.distanciaKm ? `${t.distanciaKm} km` : formatarHMS(t.tempoSeg || 0);
    const comentariosHtml = (t.comentarios || [])
      .map(c => `<div class="comentario-item"><strong>${c.autor}:</strong> ${c.texto}</div>`)
      .join("");

    return `
      <article class="card-feed">
        <div class="feed-header" style="justify-content: space-between; align-items: flex-start;">
          <div style="display:flex; gap:10px; align-items:center;">
            <div class="avatar-mini">IF</div>
            <div>
              <div class="feed-nome">Igo Franco</div>
              <div class="feed-meta">${t.data} às ${t.hora || "07:00"} • ${t.modalidade} • Brasília, DF</div>
            </div>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="btn-editar-treino" onclick="editarTreino(${t.id})" title="Editar treino">
              <i data-lucide="pencil"></i> Editar
            </button>
            <button class="btn-excluir-treino" onclick="deletarTreino(${t.id})" title="Excluir treino">
              <i data-lucide="trash-2"></i> Excluir
            </button>
          </div>
        </div>
        ${amigosHtml}
        <h3 class="feed-titulo">${titulo}</h3>
        <div class="feed-stats">
          <div><small>${labelStat1}</small><strong>${valorStat1}</strong></div>
          <div><small>Tempo</small><strong>${formatarHMS(t.tempoSeg || 0)}</strong></div>
          <div><small>Kudos</small><strong>${t.kudos || 0}</strong></div>
        </div>
        <div class="feed-acoes">
          <button class="btn-acao-social ${classeCurtido}" onclick="darKudos(${t.id})"><i data-lucide="thumbs-up"></i> ${textoCurtido}</button>
          <button class="btn-acao-social" onclick="marcarAmigoNoTreino(${t.id})"><i data-lucide="user-plus"></i> Amigo</button>
          ${btnVideo}
          <button class="btn-acao-social" onclick="compartilharRota('${t.modalidade.replace(/'/g, "\\'")}', '${detalheShare}')"><i data-lucide="share-2"></i> Enviar</button>
        </div>
        <div class="comentarios-box">
          ${comentariosHtml}
          <div class="comentario-form">
            <input type="text" id="com-${t.id}" class="input-clean" style="flex:1; padding:5px 8px; font-size:16px;" placeholder="Comentar treino...">
            <button class="btn-mini-laranja" style="padding:4px 10px;" onclick="enviarComentario(${t.id})">Enviar</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
  atualizarIcones();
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
  const nome = prompt("Digite o nome do amigo que treinou com você:");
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
    alert("Resumo copiado! Cole no WhatsApp para compartilhar.");
  } else {
    alert(texto);
  }
}

// ==========================================
// 5. DESAFIOS, ROTAS SALVAS E METAS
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
        <button class="${entrou ? "btn-secundario-mini" : "btn-mini-laranja"}" style="width:100%; justify-content:center;" onclick="participarDesafio('${d.id}')">
          ${entrou ? "Participando" : "Participar do desafio"}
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
          <div style="display:flex; gap:6px;">
            <button class="btn-secundario-mini" onclick="abrirModalRelive(${t.id})" title="Vídeo"><i data-lucide="film"></i></button>
            <button class="btn-secundario-mini" onclick="compartilharRota('${t.modalidade.replace(/'/g, "\\'")}', '${t.distanciaKm} km')">Enviar</button>
          </div>
        </div>
      `).join("")
    : `<p class="texto-cinza">Nenhuma rota gravada ainda.</p>`;
  atualizarIcones();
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
  const kmSemana = hist.slice(0, 7).reduce((acc, t) => acc + (t.distanciaKm || 0), 0);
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
// 6. EXERCÍCIOS DE MUSCULAÇÃO
// ==========================================
const BANCO_EXERCICIOS = {
  peito: [
    { nome: "Supino Reto com Barra", series: "4 x 8-10", dica: "Escápulas retraídas e desça até a linha do peito." },
    { nome: "Supino Inclinado com Halteres", series: "3 x 10-12", dica: "Foco no peitoral superior." },
    { nome: "Crucifixo na Polia (Crossover)", series: "3 x 12-15", dica: "Leve flexão nos cotovelos." },
    { nome: "Supino Reto com Halteres", series: "3 x 10-12", dica: "Maior amplitude que a barra." },
    { nome: "Supino Declinado", series: "3 x 10-12", dica: "Foco na porção inferior." },
    { nome: "Voador / Peck Deck", series: "3 x 12-15", dica: "Segure 1s no pico." },
    { nome: "Flexão de Braços", series: "3 x até a falha", dica: "Corpo alinhado e cotovelos a 45°." }
  ],
  biceps: [
    { nome: "Rosca Direta (Barra Reta ou W)", series: "4 x 8-12", dica: "Sem balançar o tronco." },
    { nome: "Rosca Alternada", series: "3 x 10-12", dica: "Gire o punho na subida." },
    { nome: "Rosca Martelo", series: "3 x 12", dica: "Foco em braquial e antebraço." },
    { nome: "Rosca Scott", series: "3 x 10-12", dica: "Isola bem o bíceps." },
    { nome: "Rosca Concentrada", series: "3 x 10-12", dica: "Cotovelo apoiado na coxa." }
  ],
  triceps: [
    { nome: "Tríceps Pulley (Corda)", series: "4 x 10-12", dica: "Abra a corda no final." },
    { nome: "Tríceps Testa", series: "3 x 10-12", dica: "Cotovelos fixos para cima." },
    { nome: "Mergulho no Banco", series: "3 x 10-12", dica: "Desça com controle." },
    { nome: "Tríceps Francês", series: "3 x 10-12", dica: "Ótimo alongamento da cabeça longa." }
  ],
  ombros: [
    { nome: "Desenvolvimento com Halteres", series: "4 x 8-12", dica: "Controle a descida." },
    { nome: "Elevação Lateral", series: "4 x 12-15", dica: "Até a linha dos ombros." },
    { nome: "Crucifixo Inverso", series: "3 x 12-15", dica: "Foco no posterior de ombro." },
    { nome: "Elevação Frontal", series: "3 x 12", dica: "Sem impulso da lombar." }
  ],
  costas: [
    { nome: "Puxada Frontal", series: "4 x 8-12", dica: "Postura ereta." },
    { nome: "Remada Curvada", series: "4 x 8-10", dica: "Aproxime as escápulas." },
    { nome: "Remada Unilateral (Serrote)", series: "3 x 10-12", dica: "Puxe o halter até o quadril." },
    { nome: "Barra Fixa", series: "4 x até a falha", dica: "Ótimo para largura das costas." }
  ],
  pernas: [
    { nome: "Agachamento Livre", series: "4 x 8-10", dica: "Core firme." },
    { nome: "Leg Press 45°", series: "4 x 10-12", dica: "Não trave os joelhos." },
    { nome: "Cadeira Extensora", series: "3 x 12-15", dica: "Segure 1s no topo." },
    { nome: "Mesa Flexora", series: "4 x 10-12", dica: "Quadril apoiado no banco." },
    { nome: "Panturrilha em Pé", series: "4 x 15-20", dica: "Amplitude máxima." }
  ],
  core: [
    { nome: "Prancha Isométrica", series: "3 x 45-60s", dica: "Corpo alinhado." },
    { nome: "Abdominal Infra", series: "3 x 12-15", dica: "Desça com controle." },
    { nome: "Abdominal Supra na Polia", series: "3 x 12-15", dica: "Enrole o tronco na descida." }
  ]
};

function renderizarExerciciosSessao(grupos) {
  const container = document.getElementById("lista-exercicios");
  if (!container) return;
  let html = "";
  grupos.forEach(grupo => {
    const lista = BANCO_EXERCICIOS[grupo] || [];
    const nomeGrupo = grupo.charAt(0).toUpperCase() + grupo.slice(1);
    const principais = lista.slice(0, 3);
    const extras = lista.slice(3);
    html += `<h4 style="margin:8px 0 6px; color:var(--cor-laranja);">${nomeGrupo}</h4>`;
    html += principais.map((ex, i) => cardExercicioHTML(ex, grupo, i)).join("");
    if (extras.length > 0) {
      html += `
        <details class="exercicios-extras">
          <summary><span>Ver mais ${extras.length} de ${nomeGrupo}</span><span class="seta-expandir">▼</span></summary>
          ${extras.map((ex, idx) => cardExercicioHTML(ex, grupo, idx + 3)).join("")}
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
      <div class="dica">${ex.dica}</div>
      <div class="controle-carga">
        <label style="font-size:0.78rem;">Carga (kg):</label>
        <input type="number" id="in-${chave}" value="${carga}" placeholder="20">
        <button onclick="localStorage.setItem('${chave}', document.getElementById('in-${chave}').value); this.textContent='OK!'">Salvar</button>
      </div>
    </div>
  `;
}

// ==========================================
// 7. GPS E MAPAS (LEAFLET + AUTO-RETOMAR)
// ==========================================
let mapa = null;
let mapaExplorar = null;
let polylineRota = null;
let marcadorPosicao = null;
let coordsRota = [];
let watchId = null;
let simInterval = null;
let distanciaKm = 0;

function inicializarMapaExplorar() {
  const div = document.getElementById("mapa-explorar");
  if (!div) return;
  if (typeof L === "undefined") {
    div.innerHTML = "<p style='padding:16px; color:#6b7280; font-size:0.85rem;'>Mapa indisponível: verifique a conexão com a internet.</p>";
    return;
  }
  if (!mapaExplorar) {
    mapaExplorar = L.map("mapa-explorar").setView([-15.838, -48.027], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
      maxZoom: 19
    }).addTo(mapaExplorar);
  }
  setTimeout(() => {
    mapaExplorar.invalidateSize();
  }, 200);
}

function inicializarMapaGPS() {
  const div = document.getElementById("mapa-gps");
  if (!div || typeof L === "undefined") return;
  if (!mapa) {
    mapa = L.map("mapa-gps").setView([-15.838, -48.027], 14);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(mapa);
    polylineRota = L.polyline([], { color: "#fc4c02", weight: 5 }).addTo(mapa);
  } else {
    mapa.invalidateSize();
  }
}

function atualizarMetricasGPS() {
  const elDist = document.getElementById("gps-distancia");
  const elPace = document.getElementById("gps-pace");
  const elLabel = document.getElementById("label-ritmo");
  if (!elDist || !elPace) return;

  if (modalidadeSelecionada.includes("Natação")) {
    const m = Math.round(distanciaKm * 1000);
    elDist.textContent = `${m} m`;
    elLabel.textContent = "Ritmo /100m";
    const p = m > 0 ? Math.round(sessaoSegundos / (m / 100)) : 0;
    elPace.textContent = `${Math.floor(p / 60)}:${String(p % 60).padStart(2, "0")}`;
  } else {
    elDist.textContent = `${distanciaKm.toFixed(2)} km`;
    const isBike = isModalidadeCiclismo(modalidadeSelecionada);
    elLabel.textContent = isBike ? "Vel. Méd" : "Pace";
    if (isBike) {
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
  if (!navigator.geolocation) {
    if (status) status.textContent = "GPS não suportado.";
    return;
  }
  coordsRota = [];
  distanciaKm = 0;
  ultimoMovimentoMs = Date.now();
  autoPausado = false;
  if (polylineRota) polylineRota.setLatLngs([]);

  watchId = navigator.geolocation.watchPosition(
    pos => {
      const { latitude: lat, longitude: lng } = pos.coords;
      if (coordsRota.length > 0) {
        const ant = coordsRota[coordsRota.length - 1];
        const t = calcularDistanciaKm(ant[0], ant[1], lat, lng);
        if (t >= 0.003) {
          distanciaKm += t;
          coordsRota.push([lat, lng]);
          ultimoMovimentoMs = Date.now();
          if (autoPausado) autoPausado = false;
        }
      } else {
        coordsRota.push([lat, lng]);
        ultimoMovimentoMs = Date.now();
      }
      if (mapa) {
        if (!marcadorPosicao) {
          marcadorPosicao = L.circleMarker([lat, lng], {
            radius: 7,
            color: "#fff",
            weight: 2,
            fillColor: "#fc4c02",
            fillOpacity: 1
          }).addTo(mapa);
        } else {
          marcadorPosicao.setLatLng([lat, lng]);
        }
        polylineRota.setLatLngs(coordsRota);
        mapa.setView([lat, lng], 16);
      }
      if (status && !autoPausado) {
        status.textContent = `GPS ativo (${coordsRota.length} pts)`;
      }
    },
    () => {
      if (status) status.textContent = "Sinal de GPS temporariamente fraco — aguardando...";
    },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
  );
}

function simularTreino() {
  pararGPS();
  coordsRota = [[-15.838, -48.027]];
  distanciaKm = 0;
  ultimoMovimentoMs = Date.now();
  autoPausado = false;
  const status = document.getElementById("gps-status");
  if (status) status.textContent = "Simulando percurso...";
  simInterval = setInterval(() => {
    if (sessaoPausada) return;
    const ant = coordsRota[coordsRota.length - 1];
    const nLat = ant[0] + 0.00045;
    const nLng = ant[1] + 0.00035;
    distanciaKm += calcularDistanciaKm(ant[0], ant[1], nLat, nLng);
    coordsRota.push([nLat, nLng]);
    ultimoMovimentoMs = Date.now();
    if (autoPausado) autoPausado = false;
    if (polylineRota && mapa) {
      polylineRota.setLatLngs(coordsRota);
      mapa.setView([nLat, nLng], 15);
    }
  }, 1000);
}

function pararGPS() {
  if (watchId !== null) navigator.geolocation.clearWatch(watchId);
  watchId = null;
  clearInterval(simInterval);
}

function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ==========================================
// 8. PERFIL E REGISTRO SEMANAL
// ==========================================
function atualizarPerfil() {
  const hist = obterHistoricoInicial();
  const totalKm = hist.reduce((acc, t) => acc + (t.distanciaKm || 0), 0);
  const elStats = document.getElementById("perfil-stats-resumo");
  if (elStats) {
    elStats.innerHTML = `<div><strong>${hist.length}</strong><small>Treinos</small></div><div><strong>${totalKm.toFixed(1)} km</strong><small>Distância</small></div>`;
  }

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
    lista.innerHTML = hist.length
      ? hist.map(t => `
          <div class="ultimo-treino">
            <span>${t.data} • <strong>${t.modalidade}</strong> ${t.amigos?.length ? `(+${t.amigos.join(", ")})` : ""}</span>
            <div style="display:flex; align-items:center; gap:6px;">
              <strong>${formatarHMS(t.tempoSeg || 0)}</strong>
              <button class="btn-editar-treino" onclick="editarTreino(${t.id})" title="Editar"><i data-lucide="pencil"></i></button>
              <button class="btn-excluir-treino" onclick="deletarTreino(${t.id})" title="Excluir"><i data-lucide="trash-2"></i></button>
            </div>
          </div>
        `).join("")
      : `<p class="texto-cinza">Nenhum treino registrado ainda.</p>`;
  }
  atualizarIcones();
}

// ==========================================
// 9. VÍDEO DO TRAJETO ESTILO RELIVE
// ==========================================
let reliveTreinoAtual = null;
let reliveBgCanvas = null;
let reliveProjecao = null;

function abrirModalRelive(idTreino) {
  const hist = obterHistoricoInicial();
  const treino = hist.find(t => t.id === idTreino) || hist[0];
  if (!treino) {
    alert("Nenhum treino encontrado para gerar vídeo.");
    return;
  }
  reliveTreinoAtual = treino;
  reliveBgCanvas = null;
  document.getElementById("modal-relive").style.display = "flex";
  document.getElementById("btn-baixar-relive").style.display = "none";
  document.getElementById("relive-status").textContent = "Carregando imagem de satélite...";

  prepararFundoSatelite(treino)
    .then(() => {
      document.getElementById("relive-status").textContent = "Satélite carregado! Clique em 'Gerar Vídeo HD'.";
      desenharFrameRelive(1, treino);
    })
    .catch(() => {
      document.getElementById("relive-status").textContent = "Sem sinal de satélite (usando mapa escuro). Clique em 'Gerar Vídeo HD'.";
      desenharFrameRelive(1, treino);
    });
  atualizarIcones();
}

function fecharModalRelive() {
  document.getElementById("modal-relive").style.display = "none";
}

function obterPontosParaRelive(treino) {
  if (treino.rota && treino.rota.length >= 2) return treino.rota;
  return [
    [-15.8380, -48.0270],
    [-15.8365, -48.0252],
    [-15.8342, -48.0245],
    [-15.8320, -48.0268],
    [-15.8305, -48.0295],
    [-15.8328, -48.0318],
    [-15.8358, -48.0308],
    [-15.8378, -48.0285]
  ];
}

function latLngParaPixelMundo(lat, lng, zoom) {
  const escala = 256 * Math.pow(2, zoom);
  const x = ((lng + 180) / 360) * escala;
  const sinLat = Math.sin((lat * Math.PI) / 180);
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * escala;
  return { x, y };
}

function carregarImagemTile(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

async function prepararFundoSatelite(treino) {
  const canvas = document.getElementById("canvas-relive");
  if (!canvas) return;
  const W = canvas.width;
  const H = canvas.height;
  const pts = obterPontosParaRelive(treino);

  const lats = pts.map(p => p[0]);
  const lngs = pts.map(p => p[1]);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const centroLat = (minLat + maxLat) / 2;
  const centroLng = (minLng + maxLng) / 2;

  let zoom = 16;
  while (zoom > 11) {
    const p1 = latLngParaPixelMundo(maxLat, minLng, zoom);
    const p2 = latLngParaPixelMundo(minLat, maxLng, zoom);
    if (Math.abs(p2.x - p1.x) < W * 0.72 && Math.abs(p2.y - p1.y) < H * 0.48) break;
    zoom--;
  }

  const centroPx = latLngParaPixelMundo(centroLat, centroLng, zoom);
  const origemX = centroPx.x - W / 2;
  const origemY = centroPx.y - H / 2;
  const tileMinX = Math.floor(origemX / 256);
  const tileMaxX = Math.floor((origemX + W) / 256);
  const tileMinY = Math.floor(origemY / 256);
  const tileMaxY = Math.floor((origemY + H) / 256);

  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const octx = off.getContext("2d");
  octx.fillStyle = "#0f172a";
  octx.fillRect(0, 0, W, H);

  const promessas = [];
  for (let tx = tileMinX; tx <= tileMaxX; tx++) {
    for (let ty = tileMinY; ty <= tileMaxY; ty++) {
      const url = `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${zoom}/${ty}/${tx}`;
      promessas.push(
        carregarImagemTile(url)
          .then(img => {
            octx.drawImage(img, tx * 256 - origemX, ty * 256 - origemY, 256, 256);
          })
          .catch(() => {})
      );
    }
  }
  await Promise.all(promessas);

  const gradTopo = octx.createLinearGradient(0, 0, 0, 260);
  gradTopo.addColorStop(0, "rgba(15,23,42,0.88)");
  gradTopo.addColorStop(1, "rgba(15,23,42,0)");
  octx.fillStyle = gradTopo;
  octx.fillRect(0, 0, W, 260);

  const gradBase = octx.createLinearGradient(0, H - 300, 0, H);
  gradBase.addColorStop(0, "rgba(15,23,42,0)");
  gradBase.addColorStop(1, "rgba(15,23,42,0.92)");
  octx.fillStyle = gradBase;
  octx.fillRect(0, H - 300, W, 300);

  reliveBgCanvas = off;
  reliveProjecao = { zoom, origemX, origemY };
}

function desenharFrameRelive(progresso, treino) {
  const canvas = document.getElementById("canvas-relive");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const pts = obterPontosParaRelive(treino);

  let mapear;
  if (reliveBgCanvas && reliveProjecao) {
    ctx.drawImage(reliveBgCanvas, 0, 0);
    mapear = ([lat, lng]) => {
      const p = latLngParaPixelMundo(lat, lng, reliveProjecao.zoom);
      return { x: p.x - reliveProjecao.origemX, y: p.y - reliveProjecao.origemY };
    };
  } else {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, "#0f172a");
    grad.addColorStop(1, "#1e293b");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const lats = pts.map(p => p[0]);
    const lngs = pts.map(p => p[1]);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const rangeLat = (maxLat - minLat) || 0.001;
    const rangeLng = (maxLng - minLng) || 0.001;
    mapear = ([lat, lng]) => ({
      x: 110 + ((lng - minLng) / rangeLng) * (W - 220),
      y: H - 360 - ((lat - minLat) / rangeLat) * (H - 620)
    });
  }

  const telaPts = pts.map(mapear);
  ctx.strokeStyle = "rgba(0,0,0,0.45)";
  ctx.lineWidth = 16;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  telaPts.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.stroke();

  const totalSegs = telaPts.length - 1;
  const posExata = progresso * totalSegs;
  const idxAtual = Math.floor(posExata);
  const frac = posExata - idxAtual;

  ctx.strokeStyle = "#fc4c02";
  ctx.lineWidth = 12;
  ctx.shadowColor = "#fc4c02";
  ctx.shadowBlur = 16;
  ctx.beginPath();
  for (let i = 0; i <= idxAtual && i < telaPts.length; i++) {
    if (i === 0) ctx.moveTo(telaPts[i].x, telaPts[i].y);
    else ctx.lineTo(telaPts[i].x, telaPts[i].y);
  }
  let ponta = telaPts[Math.min(idxAtual, totalSegs)];
  if (idxAtual < totalSegs) {
    ponta = {
      x: telaPts[idxAtual].x + (telaPts[idxAtual + 1].x - telaPts[idxAtual].x) * frac,
      y: telaPts[idxAtual].y + (telaPts[idxAtual + 1].y - telaPts[idxAtual].y) * frac
    };
    ctx.lineTo(ponta.x, ponta.y);
  }
  ctx.stroke();
  ctx.shadowBlur = 0;

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(ponta.x, ponta.y, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fc4c02";
  ctx.beginPath();
  ctx.arc(ponta.x, ponta.y, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fc4c02";
  ctx.font = "bold 28px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("SPORT PRO FIT", W / 2, 85);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 46px sans-serif";
  ctx.fillText(treino.modalidade, W / 2, 145);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "24px sans-serif";
  ctx.fillText(`${treino.data} • Brasília, DF`, W / 2, 188);

  const distAtual = ((treino.distanciaKm || 0) * progresso).toFixed(2);
  const tempoAtual = Math.round((treino.tempoSeg || 0) * progresso);
  ctx.fillStyle = "rgba(15, 23, 42, 0.80)";
  ctx.fillRect(50, H - 240, W - 100, 165);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "24px sans-serif";
  ctx.fillText("DISTÂNCIA", W * 0.3, H - 182);
  ctx.fillText("TEMPO", W * 0.7, H - 182);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 46px sans-serif";
  ctx.fillText(`${distAtual} km`, W * 0.3, H - 122);
  ctx.fillText(formatarHMS(tempoAtual), W * 0.7, H - 122);
}

function gerarVideoRelive() {
  if (!reliveTreinoAtual) return;
  const canvas = document.getElementById("canvas-relive");
  const status = document.getElementById("relive-status");
  const btnBaixar = document.getElementById("btn-baixar-relive");
  const btnGerar = document.getElementById("btn-gerar-relive");

  const stream = canvas.captureStream(30);
  const recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
  const chunks = [];

  recorder.ondataavailable = e => {
    if (e.data.size > 0) chunks.push(e.data);
  };
  recorder.onstop = () => {
    const blob = new Blob(chunks, { type: "video/webm" });
    const url = URL.createObjectURL(blob);
    btnBaixar.href = url;
    btnBaixar.style.display = "inline-flex";
    btnGerar.disabled = false;
    status.textContent = "Vídeo em satélite pronto! Clique em 'Baixar' para salvar.";
  };

  btnGerar.disabled = true;
  btnBaixar.style.display = "none";
  status.textContent = "Gravando animação HD sobre satélite (5s)...";
  recorder.start();

  const duracaoMs = 5000;
  const inicio = performance.now();
  function animar(agora) {
    const progresso = Math.min(1, (agora - inicio) / duracaoMs);
    desenharFrameRelive(progresso, reliveTreinoAtual);
    if (progresso < 1) requestAnimationFrame(animar);
    else recorder.stop();
  }
  requestAnimationFrame(animar);
}

// ==========================================
// 10. APPS E RELÓGIOS PARCEIROS + QR CODE
// ==========================================
const APPS_PARCEIROS = [
  {
    nome: "Garmin Connect",
    icone: "watch",
    sub: "Exportação .GPX e Bluetooth BLE",
    url: "https://connect.garmin.com/",
    passos: [
      "Abra o app ou site do Garmin Connect e entre no treino concluído.",
      "Toque nos 3 pontinhos (ou ícone de engrenagem) e escolha Exportar para GPX.",
      "Volte ao Sport Pro Fit e toque em Importar .GPX para salvar com mapa e vídeo.",
      "Dica: se o seu relógio transmitir FC (Frequência Cardíaca), conecte direto pelo botão Bluetooth durante o treino."
    ]
  },
  {
    nome: "Xiaomi (Mi Fitness / Zepp Life)",
    icone: "activity",
    sub: "Transmissão FC e exportação",
    url: "https://play.google.com/store/apps/details?id=com.xiaomi.wearable",
    passos: [
      "No relógio/pulseira ou no app Mi Fitness / Zepp Life, ative a opção de transmitir frequência cardíaca (Bluetooth).",
      "No Sport Pro Fit, inicie o treino e toque em Conectar Sensor para ler seus batimentos ao vivo.",
      "Para rotas, exporte o arquivo .GPX pelo app (ou via Strava/Zepp) e clique em Importar .GPX."
    ]
  },
  {
    nome: "Da Fit / Imense (ex: 757A)",
    icone: "smartphone",
    sub: "Sincronização via app oficial",
    url: "https://play.google.com/store/apps/details?id=com.crrepa.band.dafit",
    passos: [
      "Pareie o relógio (ex: Imense 757A) normalmente dentro do aplicativo Da Fit no celular.",
      "Como o Da Fit não exporta .GPX nativamente, grave o percurso GPS pelo Sport Pro Fit enquanto o relógio acompanha no pulso.",
      "Se o modelo transmitir FC aberta via BLE, desconecte do Da Fit por alguns segundos e toque em Conectar Sensor no Sport Pro Fit."
    ]
  }
];

function renderizarAppsParceiros() {
  const container = document.getElementById("lista-apps-parceiros");
  if (!container) return;

  container.innerHTML = APPS_PARCEIROS.map(app => {
    const nomeEsc = app.nome.replace(/'/g, "\\'");
    const urlEsc = app.url.replace(/'/g, "\\'");
    const passosHtml = app.passos.map(p => `<li>${p}</li>`).join("");
    return `
      <details class="card-parceiro">
        <summary>
          <div class="parceiro-info">
            <span class="parceiro-icone"><i data-lucide="${app.icone}"></i></span>
            <div>
              <div>${app.nome}</div>
              <small class="texto-cinza" style="font-weight:500;">${app.sub}</small>
            </div>
          </div>
          <span class="seta-expandir">▼</span>
        </summary>
        <div class="parceiro-passos">
          <ol>${passosHtml}</ol>
          <div class="parceiro-acoes">
            <button type="button" class="btn-secundario-mini btn-com-icone" style="flex:1; justify-content:center;" onclick="abrirModalQRCode('${nomeEsc}', '${urlEsc}', 'Aponte a câmera do celular para abrir o ${nomeEsc}.')">
              <i data-lucide="qr-code"></i> QR Code
            </button>
            <a href="${app.url}" target="_blank" rel="noopener" class="btn-mini-laranja btn-com-icone" style="flex:1; justify-content:center; text-decoration:none;">
              <i data-lucide="external-link"></i> Abrir App
            </a>
          </div>
        </div>
      </details>
    `;
  }).join("");
  atualizarIcones();
}

function abrirModalQRCode(titulo, url, desc) {
  const modal = document.getElementById("modal-qrcode");
  const img = document.getElementById("img-qrcode");
  const elTitulo = document.getElementById("qrcode-titulo");
  const elDesc = document.getElementById("qrcode-desc");
  const elLink = document.getElementById("qrcode-link");
  if (!modal || !img) return;

  const urlFinal = url && url.startsWith("http") ? url : window.location.href;
  img.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(urlFinal)}`;
  if (elTitulo) elTitulo.innerHTML = `<i data-lucide="qr-code" class="icone-inline laranja"></i> ${titulo}`;
  if (elDesc) elDesc.textContent = desc || "Aponte a câmera do celular para abrir o link.";
  if (elLink) elLink.href = urlFinal;

  modal.style.display = "flex";
  atualizarIcones();
}

function fecharModalQRCode() {
  const modal = document.getElementById("modal-qrcode");
  if (modal) modal.style.display = "none";
}

// ==========================================
// 11. INICIALIZAÇÃO
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  renderizarFeed();
  renderizarCategoriasModalidades();
  renderizarAppsParceiros();
  atualizarIcones();
});