// ==========================================
// 0. UTILITÁRIOS, ÍCONES E AUTENTICAÇÃO
// ==========================================
function atualizarIcones() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

let modoLogin = "entrar";

function obterUsuarioLogado() {
  try {
    const raw = localStorage.getItem("spf_usuario_logado");
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}

function obterIniciais(nome) {
  const partes = (nome || "Igo Franco").trim().split(/\s+/);
  if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
  return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
}

function verificarLogin() {
  const user = obterUsuarioLogado();
  const telaLogin = document.getElementById("tela-login");
  if (telaLogin) telaLogin.style.display = user ? "none" : "flex";
}

function alternarAbaLogin(modo) {
  modoLogin = modo;
  document.getElementById("tab-entrar").classList.toggle("ativa", modo === "entrar");
  document.getElementById("tab-cadastro").classList.toggle("ativa", modo === "cadastro");
  document.getElementById("campo-nome-cadastro").style.display = modo === "cadastro" ? "block" : "none";
  document.getElementById("campo-cidade-cadastro").style.display = modo === "cadastro" ? "block" : "none";
  document.getElementById("btn-submit-login").textContent = modo === "cadastro" ? "Criar Conta e Entrar" : "Entrar no App";
}

function realizarLogin(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const senha = document.getElementById("login-senha").value.trim();
  if (!email || !senha) return;
  const existente = obterUsuarioLogado();
  const usuario = {
    nome: modoLogin === "cadastro" ? (document.getElementById("login-nome").value.trim() || "Atleta") : (existente?.nome || email.split("@")[0]),
    email,
    cidade: modoLogin === "cadastro" ? (document.getElementById("login-cidade").value.trim() || "Brasília, DF") : (existente?.cidade || "Brasília, DF"),
    foto: existente?.foto || localStorage.getItem("spf_foto_perfil") || "",
    foco: existente?.foco || "Correr 16 km e manter constância na musculação."
  };
  localStorage.setItem("spf_usuario_logado", JSON.stringify(usuario));
  verificarLogin();
  atualizarPerfil();
  renderizarFeed();
}

function entrarComoConvidado() {
  const usuario = {
    nome: "Igo Franco",
    email: "igo@sportprofit.app",
    cidade: "Brasília, DF",
    foto: localStorage.getItem("spf_foto_perfil") || "",
    foco: "Correr 16 km e manter constância na musculação."
  };
  localStorage.setItem("spf_usuario_logado", JSON.stringify(usuario));
  verificarLogin();
  atualizarPerfil();
  renderizarFeed();
}

function sairDaConta() {
  if (!confirm("Deseja sair da sua conta?")) return;
  localStorage.removeItem("spf_usuario_logado");
  verificarLogin();
}

// ==========================================
// 1. CATEGORIAS E MODALIDADES
// ==========================================
const CATEGORIAS_ESPORTES = [
  {
    titulo: "Esportes praticados com os pés",
    itens: [
      { nome: "Corrida", icone: "footprints", tipo: "gps", subtipos: [{ nome: "Corrida ao ar livre", tipo: "gps" }, { nome: "Corrida em esteira", tipo: "forca" }, { nome: "Corrida em pista", tipo: "gps" }, { nome: "Tiros / Intervalado", tipo: "gps" }, { nome: "Corrida de prova", tipo: "gps" }] },
      { nome: "Trail run", icone: "mountain", tipo: "gps", subtipos: [{ nome: "Trail run em montanha", tipo: "gps" }, { nome: "Trail run em parque/terra", tipo: "gps" }] },
      { nome: "Caminhada", icone: "compass", tipo: "gps", subtipos: [{ nome: "Caminhada ao ar livre", tipo: "gps" }, { nome: "Caminhada em esteira", tipo: "forca" }, { nome: "Caminhada rápida (Power Walk)", tipo: "gps" }] },
      { nome: "Trilha", icone: "trees", tipo: "gps", subtipos: [{ nome: "Trilha leve", tipo: "gps" }, { nome: "Trilha moderada/pesada", tipo: "gps" }] }
    ]
  },
  {
    titulo: "Esportes de ciclismo",
    itens: [
      { nome: "Pedalada", icone: "bike", tipo: "gps", subtipos: [{ nome: "Pedalada ao ar livre (Estrada)", tipo: "gps" }, { nome: "Pedalada urbana", tipo: "gps" }, { nome: "Bicicleta ergométrica / Spinning", tipo: "forca" }] },
      { nome: "Pedalada de mountain bike", icone: "mountain-snow", tipo: "gps", subtipos: [{ nome: "MTB Trilha (XC)", tipo: "gps" }, { nome: "MTB Estradão", tipo: "gps" }] },
      { nome: "Pedalada em Gravel bike", icone: "route", tipo: "gps" },
      { nome: "Pedalada de bicicleta elétrica", icone: "zap", tipo: "gps" }
    ]
  },
  {
    titulo: "Musculação",
    itens: [
      { nome: "Musculação", icone: "dumbbell", tipo: "forca", subtipos: [{ nome: "Musculação (Hipertrofia)", tipo: "forca" }, { nome: "Musculação (Força)", tipo: "forca" }, { nome: "Treino Funcional", tipo: "forca" }, { nome: "Calistenia / Peso do corpo", tipo: "forca" }] },
      { nome: "Treino HIIT", icone: "timer", tipo: "forca" },
      { nome: "Crossfit", icone: "zap", tipo: "forca" },
      { nome: "Fisioterapia", icone: "heart-pulse", tipo: "forca" }
    ]
  },
  {
    titulo: "Outros esportes",
    itens: [
      { nome: "Natação", icone: "waves", tipo: "gps", subtipos: [{ nome: "Natação em piscina", tipo: "forca" }, { nome: "Natação em águas abertas", tipo: "gps" }] },
      { nome: "Futebol", icone: "shield", tipo: "gps" },
      { nome: "Tênis", icone: "circle-dot", tipo: "gps" },
      { nome: "Elíptico", icone: "refresh-cw", tipo: "forca" },
      { nome: "Ioga", icone: "sparkles", tipo: "forca" },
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

function renderizarCategoriasModalidades(filtro = "") {
  const container = document.getElementById("lista-categorias-modalidades");
  if (!container) return;
  const termo = filtro.trim().toLowerCase();
  let html = "";
  CATEGORIAS_ESPORTES.forEach(cat => {
    const filtrados = termo
      ? cat.itens.filter(i => i.nome.toLowerCase().includes(termo) || (i.subtipos && i.subtipos.some(s => s.nome.toLowerCase().includes(termo))))
      : cat.itens;
    if (filtrados.length === 0) return;
    html += `<div class="categoria-titulo">${cat.titulo}</div><div class="grade-categoria">`;
    html += filtrados.map(item => {
      const temSub = Array.isArray(item.subtipos) && item.subtipos.length > 0;
      const aberto = temSub && (categoriaAberta === item.nome || (termo && item.subtipos.some(s => s.nome.toLowerCase().includes(termo))));
      const selPai = item.nome === modalidadeSelecionada || (temSub && item.subtipos.some(s => s.nome === modalidadeSelecionada));
      const subHtml = aberto
        ? `<div class="subopcoes-lista">` + item.subtipos.map(sub => {
            const subSel = sub.nome === modalidadeSelecionada ? "selecionada" : "";
            return `<button type="button" class="btn-subopcao ${subSel}" onclick="selecionarSubModalidade('${sub.nome.replace(/'/g, "\\'")}')">${sub.nome}</button>`;
          }).join("") + `</div>`
        : "";
      return `
        <div class="card-modalidade-wrap ${aberto ? "aberto" : ""}">
          <button type="button" class="card-modalidade-compacto ${selPai ? "selecionada" : ""}" onclick="clicarModalidade('${item.nome.replace(/'/g, "\\'")}', ${temSub})">
            <span class="icone-mod"><i data-lucide="${item.icone}"></i></span>
            <strong>${item.nome}</strong>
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
  categoriaAberta = temSub ? (categoriaAberta === nome ? null : nome) : null;
  modalidadeSelecionada = nome;
  document.getElementById("label-modalidade-selecionada").textContent = nome;
  renderizarCategoriasModalidades(document.getElementById("busca-modalidade")?.value || "");
}

function selecionarSubModalidade(subNome) {
  modalidadeSelecionada = subNome;
  document.getElementById("label-modalidade-selecionada").textContent = subNome;
  renderizarCategoriasModalidades(document.getElementById("busca-modalidade")?.value || "");
}

function filtrarModalidades(texto) { renderizarCategoriasModalidades(texto); }

// ==========================================
// 2. NAVEGAÇÃO
// ==========================================
function navegar(tela) {
  document.querySelectorAll(".tela").forEach(el => el.classList.remove("ativa"));
  document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("ativa"));
  document.getElementById(`tela-${tela}`)?.classList.add("ativa");
  document.getElementById(`nav-${tela}`)?.classList.add("ativa");

  if (tela === "mapas") setTimeout(inicializarMapaExplorar, 150);
  if (tela === "desafios") renderizarDesafios();
  if (tela === "voce") { atualizarPerfil(); renderizarGaleriaFotos(); renderizarAppsParceiros(); }
  if (tela === "inicio") renderizarFeed();
  if (tela === "treino") renderizarCategoriasModalidades(document.getElementById("busca-modalidade")?.value || "");
  atualizarIcones();
}

function alternarAbaPerfil(aba) {
  ["progresso", "atividades", "galeria", "mais"].forEach(id => {
    const p = document.getElementById(`ppainel-${id}`);
    const b = document.getElementById(`ptab-${id}`);
    if (p) p.style.display = id === aba ? "block" : "none";
    if (b) b.classList.toggle("ativa", id === aba);
  });
  if (aba === "galeria") renderizarGaleriaFotos();
  if (aba === "progresso") atualizarDashboardProgresso();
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
  if (aba === "feed") renderizarFeed();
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
  document.getElementById("label-modalidade-selecionada").textContent = modalidade;
}

// ==========================================
// 3. FOTOS DE PERFIL E GALERIA
// ==========================================
function selecionarFotoPerfil(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const dataUrl = e.target.result;
    localStorage.setItem("spf_foto_perfil", dataUrl);
    const user = obterUsuarioLogado();
    if (user) { user.foto = dataUrl; localStorage.setItem("spf_usuario_logado", JSON.stringify(user)); }
    atualizarPerfil();
    renderizarFeed();
  };
  reader.readAsDataURL(file);
}

function obterGaleriaFotos() { try { return JSON.parse(localStorage.getItem("spf_galeria_fotos") || "[]"); } catch (e) { return []; } }
function adicionarFotoGaleria(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const fotos = obterGaleriaFotos();
    fotos.unshift({ id: Date.now(), src: e.target.result, data: new Date().toLocaleDateString("pt-BR") });
    localStorage.setItem("spf_galeria_fotos", JSON.stringify(fotos.slice(0, 18)));
    renderizarGaleriaFotos();
  };
  reader.readAsDataURL(file);
}
function removerFotoGaleria(id) {
  if (!confirm("Remover esta foto?")) return;
  localStorage.setItem("spf_galeria_fotos", JSON.stringify(obterGaleriaFotos().filter(f => f.id !== id)));
  renderizarGaleriaFotos();
}
function renderizarGaleriaFotos() {
  const container = document.getElementById("grade-galeria-fotos");
  if (!container) return;
  const fotos = obterGaleriaFotos();
  container.innerHTML = fotos.length
    ? fotos.map(f => `<div class="foto-galeria-item"><img src="${f.src}" alt="Foto" /><button type="button" class="btn-del-foto" onclick="removerFotoGaleria(${f.id})">✕</button></div>`).join("")
    : `<p class="texto-cinza" style="grid-column:1/-1; text-align:center; padding:16px 0; font-size:0.84rem;">Nenhuma foto na galeria ainda.</p>`;
}

function abrirModalEditarPerfil() {
  const user = obterUsuarioLogado() || { nome: "Igo Franco", cidade: "Brasília, DF" };
  document.getElementById("edit-perfil-nome").value = user.nome || "Igo Franco";
  document.getElementById("edit-perfil-cidade").value = user.cidade || "Brasília, DF";
  document.getElementById("modal-editar-perfil").style.display = "flex";
  atualizarIcones();
}
function fecharModalEditarPerfil() { document.getElementById("modal-editar-perfil").style.display = "none"; }
function salvarEdicaoPerfil() {
  const user = obterUsuarioLogado() || { email: "igo@sportprofit.app" };
  user.nome = document.getElementById("edit-perfil-nome").value.trim() || "Igo Franco";
  user.cidade = document.getElementById("edit-perfil-cidade").value.trim() || "Brasília, DF";
  localStorage.setItem("spf_usuario_logado", JSON.stringify(user));
  fecharModalEditarPerfil();
  atualizarPerfil();
  renderizarFeed();
}
function editarFocoPerfil() {
  const user = obterUsuarioLogado() || { nome: "Igo Franco", cidade: "Brasília, DF" };
  const novo = prompt("Qual é o seu foco atual?", user.foco || "Correr 16 km e manter constância na musculação.");
  if (novo === null) return;
  user.foco = novo.trim();
  localStorage.setItem("spf_usuario_logado", JSON.stringify(user));
  atualizarPerfil();
}
function compartilharPerfil() {
  const user = obterUsuarioLogado() || { nome: "Igo Franco" };
  compartilharRota(`Perfil de ${user.nome}`, "Acompanhe meus treinos no Sport Pro Fit");
}

// ==========================================
// 4. TREINO ATIVO, WAKE LOCK E GPS DE ALTA PRECISÃO
// ==========================================
let modalidadeSelecionada = "Musculação";
let gruposSelecionados = [];
let sessaoInterval = null;
let sessaoSegundos = 0;
let sessaoPausada = false;
let ultimoTreinoId = null;
let wakeLockRef = null;

async function ativarWakeLock() {
  try {
    if ("wakeLock" in navigator) wakeLockRef = await navigator.wakeLock.request("screen");
  } catch (e) {}
}
function desativarWakeLock() {
  try { if (wakeLockRef) { wakeLockRef.release(); wakeLockRef = null; } } catch (e) {}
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
  gruposSelecionados = [];
  document.getElementById("ativo-cronometro").textContent = "00:00:00";

  ativarWakeLock();

  sessaoInterval = setInterval(() => {
    if (!sessaoPausada) {
      sessaoSegundos++;
      document.getElementById("ativo-cronometro").textContent = formatarHMS(sessaoSegundos);
      atualizarMetricasGPS();
    }
  }, 1000);

  const isForca = isModalidadeForca(modalidadeSelecionada);
  document.getElementById("ativo-lista-exercicios-box").style.display = isForca ? "block" : "none";
  document.getElementById("ativo-metricas-gps").style.display = isForca ? "none" : "flex";
  document.getElementById("ativo-mapa-container").style.display = isForca ? "none" : "block";

  if (isForca) renderizarExerciciosSessao(["peito", "costas", "biceps", "triceps", "ombros", "pernas", "core"]);
  else setTimeout(() => { inicializarMapaGPS(); iniciarGPS(); }, 150);
  atualizarIcones();
}

function pausarOuRetomarTreino() {
  sessaoPausada = !sessaoPausada;
  const btn = document.getElementById("btn-pausar-treino");
  if (btn) btn.innerHTML = sessaoPausada ? `<i data-lucide="play"></i> Retomar` : `<i data-lucide="pause"></i> Pausar`;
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

  document.getElementById("treino-ativo").style.display = "none";
  document.getElementById("treino-resumo").style.display = "block";
  document.getElementById("resumo-tipo").textContent = modalidadeSelecionada;
  document.getElementById("resumo-tempo-dist").textContent = isForca
    ? `Duração: ${formatarHMS(sessaoSegundos)}`
    : `Duração: ${formatarHMS(sessaoSegundos)} • Distância: ${distanciaKm.toFixed(2)} km`;
  document.getElementById("resumo-amigos").textContent = amigos.length ? `Marcado com: ${amigos.join(", ")}` : "";

  document.getElementById("btn-resumo-relive").style.display = isForca ? "none" : "inline-flex";
  document.getElementById("resumo-mapa-muscular").style.display = isForca ? "block" : "none";
  document.getElementById("resumo-seletor-musculos").style.display = isForca ? "block" : "none";
  atualizarIcones();
}

function toggleChipResumo(chip) {
  const grupo = chip.getAttribute("data-grupo");
  chip.classList.toggle("ativo");
  if (chip.classList.contains("ativo")) { if (!gruposSelecionados.includes(grupo)) gruposSelecionados.push(grupo); }
  else gruposSelecionados = gruposSelecionados.filter(g => g !== grupo);
  document.querySelectorAll("#resumo-mapa-muscular svg .musculo").forEach(el => el.classList.remove("ativo"));
  gruposSelecionados.forEach(g => document.querySelectorAll(`#resumo-mapa-muscular svg .musc-${g}`).forEach(el => el.classList.add("ativo")));
  const nomes = { peito: "Peito", costas: "Costas", biceps: "Bíceps", triceps: "Tríceps", ombros: "Ombros", pernas: "Pernas", core: "Core" };
  document.getElementById("resumo-legenda-musculos").textContent = gruposSelecionados.length
    ? "Trabalhados: " + gruposSelecionados.map(g => nomes[g] || g).join(", ")
    : "Nenhum músculo selecionado ainda.";
}
function salvarMusculosDoResumo() {
  if (!ultimoTreinoId) return;
  const hist = obterHistoricoInicial();
  const item = hist.find(t => t.id === ultimoTreinoId);
  if (item) { item.grupos = [...gruposSelecionados]; localStorage.setItem("historico_gps", JSON.stringify(hist)); alert("Músculos salvos no treino!"); }
}

let bleDevice = null;
async function conectarSensorCardiaco() {
  if (!navigator.bluetooth) { alert("Bluetooth Web não suportado neste navegador."); return; }
  try {
    const device = await navigator.bluetooth.requestDevice({ filters: [{ services: ["heart_rate"] }] });
    bleDevice = device;
    const server = await device.gatt.connect();
    const service = await server.getPrimaryService("heart_rate");
    const characteristic = await service.getCharacteristic("heart_rate_measurement");
    await characteristic.startNotifications();
    characteristic.addEventListener("characteristicvaluechanged", event => {
      const data = event.target.value;
      const bpm = (data.getUint8(0) & 0x1) ? data.getUint16(1, true) : data.getUint8(1);
      const el = document.getElementById("bpm-ao-vivo");
      if (el) el.textContent = `${bpm} BPM`;
    });
    const btnBle = document.getElementById("btn-conectar-ble");
    if (btnBle) { btnBle.classList.add("btn-ble-conectado"); btnBle.innerHTML = `<i data-lucide="bluetooth-connected"></i> ${device.name || "Conectado"}`; atualizarIcones(); }
  } catch (err) {}
}
function desconectarSensorCardiaco() { try { if (bleDevice?.gatt?.connected) bleDevice.gatt.disconnect(); } catch (e) {} bleDevice = null; }

function acionarImportacaoGPX() { const i = document.getElementById("input-importar-gpx"); if (i) { i.value = ""; i.click(); } }
function importarArquivoGPX(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try {
      const xmlDoc = new DOMParser().parseFromString(e.target.result, "application/xml");
      const trkpts = Array.from(xmlDoc.getElementsByTagName("trkpt"));
      if (trkpts.length < 2) { alert("Arquivo GPX inválido."); return; }
      const rota = [];
      let distTotal = 0;
      trkpts.forEach(pt => {
        const lat = parseFloat(pt.getAttribute("lat"));
        const lon = parseFloat(pt.getAttribute("lon"));
        if (isNaN(lat) || isNaN(lon)) return;
        if (rota.length > 0) distTotal += calcularDistanciaKm(rota[rota.length - 1][0], rota[rota.length - 1][1], lat, lon);
        rota.push([lat, lon]);
      });
      const hist = obterHistoricoInicial();
      hist.unshift({ id: Date.now(), data: new Date().toLocaleDateString("pt-BR"), hora: "07:00", modalidade: "Corrida (GPX)", distanciaKm: Number(distTotal.toFixed(2)), tempoSeg: 0, grupos: [], rota, amigos: [], kudos: 0, curtido: false, comentarios: [] });
      localStorage.setItem("historico_gps", JSON.stringify(hist));
      alert(`GPX importado: ${distTotal.toFixed(2)} km!`);
      navegar("inicio");
    } catch (err) { alert("Erro ao ler arquivo GPX."); }
  };
  reader.readAsText(file);
}

// ==========================================
// 5. FEED COM MINI-MAPA DA ROTA
// ==========================================
let mapasFeedInstances = [];

function obterHistoricoInicial() {
  try {
    const salvo = localStorage.getItem("historico_gps");
    if (!salvo) return [];
    const parsed = JSON.parse(salvo);
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) { return []; }
}

function deletarTreino(id) {
  if (!confirm("Excluir este treino?")) return;
  localStorage.setItem("historico_gps", JSON.stringify(obterHistoricoInicial().filter(t => t.id !== id)));
  renderizarFeed();
  atualizarPerfil();
  atualizarMetaUI();
}

function editarTreino(id) {
  const hist = obterHistoricoInicial();
  const item = hist.find(t => t.id === id);
  if (!item) return;
  const novaMod = prompt("Modalidade:", item.modalidade || "Corrida");
  if (novaMod !== null) item.modalidade = novaMod.trim() || item.modalidade;
  if (!isModalidadeForca(item.modalidade)) {
    const novaDist = prompt("Distância (km):", String(item.distanciaKm ?? 0));
    if (novaDist !== null) {
      const n = parseFloat(novaDist.replace(",", "."));
      if (!isNaN(n) && n >= 0) item.distanciaKm = Number(n.toFixed(2));
    }
  }
  localStorage.setItem("historico_gps", JSON.stringify(hist));
  renderizarFeed();
  atualizarPerfil();
}

function renderizarFeed() {
  const feed = document.getElementById("feed-atividades");
  if (!feed) return;

  // Limpa instâncias anteriores de mini-mapas para evitar vazamento de memória
  mapasFeedInstances.forEach(m => { try { m.remove(); } catch (e) {} });
  mapasFeedInstances = [];

  const hist = obterHistoricoInicial();
  const user = obterUsuarioLogado() || { nome: "Igo Franco", cidade: "Brasília, DF", foto: "" };
  const avatarHtml = user.foto ? `<img src="${user.foto}" alt="Foto" />` : obterIniciais(user.nome);

  if (hist.length === 0) {
    feed.innerHTML = `<div class="card-feed" style="text-align:center;"><p class="texto-cinza">Nenhuma atividade gravada ainda. Toque em <strong>Treino</strong> para começar!</p></div>`;
    return;
  }

  feed.innerHTML = hist.map(t => {
    const isForca = isModalidadeForca(t.modalidade);
    const temRota = Array.isArray(t.rota) && t.rota.length >= 2;
    const mapaFeedHtml = (!isForca && temRota)
      ? `<div id="mapa-feed-${t.id}" class="feed-mapa-mini"></div>`
      : (!isForca && t.distanciaKm > 0)
        ? `<div class="feed-mapa-mini" style="display:flex; align-items:center; justify-content:center; color:#6b7280; font-size:0.8rem;">Percurso salvo sem pontos GPS suficientes</div>`
        : "";

    return `
      <article class="card-feed">
        <div class="feed-header" style="justify-content:space-between; align-items:flex-start;">
          <div style="display:flex; gap:10px; align-items:center;">
            <div class="avatar-mini">${avatarHtml}</div>
            <div>
              <div class="feed-nome">${user.nome}</div>
              <div class="feed-meta">${t.data} às ${t.hora || "07:00"} • ${t.modalidade}</div>
            </div>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="btn-editar-treino" onclick="editarTreino(${t.id})"><i data-lucide="pencil"></i></button>
            <button class="btn-excluir-treino" onclick="deletarTreino(${t.id})"><i data-lucide="trash-2"></i></button>
          </div>
        </div>
        <h3 class="feed-titulo">Treino de ${t.modalidade}</h3>
        <div class="feed-stats">
          <div><small>${isForca ? "Músculos" : "Distância"}</small><strong>${isForca ? (t.grupos?.length || 0) + " grp" : t.distanciaKm + " km"}</strong></div>
          <div><small>Tempo</small><strong>${formatarHMS(t.tempoSeg || 0)}</strong></div>
          <div><small>Kudos</small><strong>${t.kudos || 0}</strong></div>
        </div>
        ${mapaFeedHtml}
        <div class="feed-acoes">
          <button class="btn-acao-social ${t.curtido ? "curtido" : ""}" onclick="darKudos(${t.id})"><i data-lucide="thumbs-up"></i> ${t.curtido ? "Curtido" : "Kudos"}</button>
          ${isForca ? "" : `<button class="btn-acao-social" onclick="abrirModalRelive(${t.id})"><i data-lucide="film"></i> Vídeo</button>`}
          <button class="btn-acao-social" onclick="compartilharRota('${t.modalidade.replace(/'/g, "\\'")}', '${t.distanciaKm} km')"><i data-lucide="share-2"></i> Enviar</button>
        </div>
      </article>
    `;
  }).join("");

  atualizarIcones();

  // Inicializa os mini-mapas Leaflet de cada card com rota salva
  if (typeof L !== "undefined") {
    setTimeout(() => {
      hist.forEach(t => {
        if (!isModalidadeForca(t.modalidade) && Array.isArray(t.rota) && t.rota.length >= 2) {
          const el = document.getElementById(`mapa-feed-${t.id}`);
          if (!el) return;
          const m = L.map(el, {
            zoomControl: false,
            attributionControl: false,
            dragging: false,
            scrollWheelZoom: false,
            doubleClickZoom: false,
            boxZoom: false,
            keyboard: false,
            tap: false
          });
          L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png").addTo(m);
          const poly = L.polyline(t.rota, { color: "#fc4c02", weight: 4.5, lineCap: "round", lineJoin: "round" }).addTo(m);
          L.circleMarker(t.rota[0], { radius: 4, color: "#fff", weight: 1.5, fillColor: "#10b981", fillOpacity: 1 }).addTo(m);
          L.circleMarker(t.rota[t.rota.length - 1], { radius: 4, color: "#fff", weight: 1.5, fillColor: "#ef4444", fillOpacity: 1 }).addTo(m);
          m.fitBounds(poly.getBounds(), { padding: [16, 16] });
          mapasFeedInstances.push(m);
        }
      });
    }, 100);
  }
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

function compartilharRota(titulo, detalhe) {
  const texto = `${titulo} (${detalhe}) — Sport Pro Fit!`;
  if (navigator.share) navigator.share({ title: "Sport Pro Fit", text: texto }).catch(() => {});
  else if (navigator.clipboard) { navigator.clipboard.writeText(texto); alert("Copiado!"); }
}

const DESAFIOS_PADRAO = [
  { id: "d1", titulo: "Desafio do mês: 10 dias de atividade", desc: "Faça pelo menos 15 min de atividade por dia.", selo: "10x" },
  { id: "d2", titulo: "100 km de Corrida", desc: "Some 100 km correndo neste mês.", selo: "100 km" },
  { id: "d3", titulo: "200 km de Pedal", desc: "Complete 200 km de ciclismo no mês.", selo: "200 km" }
];
function renderizarDesafios() {
  const c = document.getElementById("lista-desafios");
  if (!c) return;
  const aceitos = JSON.parse(localStorage.getItem("desafios_aceitos") || "[]");
  c.innerHTML = DESAFIOS_PADRAO.map(d => `<div class="card-desafio"><div class="desafio-topo"><strong>${d.titulo}</strong><span class="desafio-selo">${d.selo}</span></div><p class="texto-cinza" style="font-size:0.82rem; margin-bottom:10px;">${d.desc}</p><button class="${aceitos.includes(d.id) ? "btn-secundario-mini" : "btn-mini-laranja"}" style="width:100%; justify-content:center;" onclick="participarDesafio('${d.id}')">${aceitos.includes(d.id) ? "Participando" : "Participar do desafio"}</button></div>`).join("");
}
function participarDesafio(id) {
  let a = JSON.parse(localStorage.getItem("desafios_aceitos") || "[]");
  a = a.includes(id) ? a.filter(x => x !== id) : [...a, id];
  localStorage.setItem("desafios_aceitos", JSON.stringify(a));
  renderizarDesafios();
}
function renderizarRotasSalvas() {
  const el = document.getElementById("lista-rotas-salvas");
  if (!el) return;
  const hist = obterHistoricoInicial().filter(t => t.distanciaKm > 0);
  el.innerHTML = hist.length
    ? hist.map(t => `<div class="item-grupo"><div><strong>${t.modalidade} (${t.data})</strong><small>${t.distanciaKm} km • ${(t.rota?.length || 0)} pts GPS</small></div><button class="btn-secundario-mini" onclick="abrirModalRelive(${t.id})"><i data-lucide="film"></i></button></div>`).join("")
    : `<p class="texto-cinza">Nenhuma rota gravada ainda.</p>`;
  atualizarIcones();
}
function obterMetas() { return JSON.parse(localStorage.getItem("metas_km") || '{"diaria":5,"semanal":30,"mensal":100}'); }
function carregarValorMetaEdit() { const t = document.getElementById("tipo-meta-edit")?.value || "mensal"; const i = document.getElementById("input-meta-km"); if (i) i.value = obterMetas()[t]; }
function salvarMeta() { const t = document.getElementById("tipo-meta-edit")?.value || "mensal"; const v = parseFloat(document.getElementById("input-meta-km")?.value) || 0; if (v <= 0) return; const m = obterMetas(); m[t] = v; localStorage.setItem("metas_km", JSON.stringify(m)); atualizarMetaUI(); }
function atualizarMetaUI() {
  const metas = obterMetas(), hist = obterHistoricoInicial(), kmMes = hist.reduce((a, t) => a + (t.distanciaKm || 0), 0);
  const p = (tipo, atual, alvo) => { const pct = Math.min(100, Math.round((atual / alvo) * 100)); document.getElementById(`barra-meta-${tipo}`).style.width = `${pct}%`; document.getElementById(`texto-meta-${tipo}`).textContent = `${atual.toFixed(1)} / ${alvo} km (${pct}%)`; };
  p("diaria", kmMes > 0 ? hist[0]?.distanciaKm || 0 : 0, metas.diaria);
  p("semanal", kmMes, metas.semanal);
  p("mensal", kmMes, metas.mensal);
}

// ==========================================
// 6. PERFIL E PROGRESSO
// ==========================================
function atualizarPerfil() {
  const user = obterUsuarioLogado() || { nome: "Igo Franco", cidade: "Brasília, DF", foto: "", foco: "Correr 16 km e manter constância na musculação." };
  const hist = obterHistoricoInicial(), totalKm = hist.reduce((acc, t) => acc + (t.distanciaKm || 0), 0);
  document.getElementById("perfil-nome-exibicao").textContent = user.nome || "Igo Franco";
  document.getElementById("perfil-cidade-exibicao").textContent = user.cidade || "Brasília, DF";
  document.getElementById("perfil-atividades-count").textContent = `${hist.length} atividades`;
  document.getElementById("texto-foco-perfil").textContent = user.foco || "Correr 16 km e manter constância na musculação.";

  const img = document.getElementById("perfil-foto-img"), ini = document.getElementById("perfil-foto-iniciais");
  const foto = user.foto || localStorage.getItem("spf_foto_perfil") || "";
  if (foto) { img.src = foto; img.style.display = "block"; ini.style.display = "none"; }
  else { img.style.display = "none"; ini.style.display = "flex"; ini.textContent = obterIniciais(user.nome); }

  const elStats = document.getElementById("perfil-stats-resumo");
  if (elStats) elStats.innerHTML = `<div><strong>${hist.length}</strong><small>Treinos</small></div><div><strong>${totalKm.toFixed(1)} km</strong><small>Distância</small></div>`;
  const lista = document.getElementById("lista-historico");
  if (lista) lista.innerHTML = hist.length ? hist.map(t => `<div class="ultimo-treino"><span>${t.data} • <strong>${t.modalidade}</strong></span><strong>${formatarHMS(t.tempoSeg || 0)}</strong></div>`).join("") : `<p class="texto-cinza">Nenhum treino registrado ainda.</p>`;

  atualizarDashboardProgresso();
  atualizarIcones();
}

function atualizarDashboardProgresso() {
  const hist = obterHistoricoInicial();
  const filtro = document.getElementById("prog-filtro-esporte")?.value || "todos";
  const filtrados = hist.filter(t => {
    const mod = (t.modalidade || "").toLowerCase();
    if (filtro === "corrida") return mod.includes("corrida") || mod.includes("trail");
    if (filtro === "ciclismo") return mod.includes("pedal") || mod.includes("bike");
    if (filtro === "musculacao") return mod.includes("muscul");
    return true;
  });
  const distTotal = filtrados.reduce((acc, t) => acc + (t.distanciaKm || 0), 0);
  const minTotal = Math.round(filtrados.reduce((acc, t) => acc + (t.tempoSeg || 0), 0) / 60);
  const hMes = Math.floor(minTotal / 60), mMes = minTotal % 60;

  document.getElementById("prog-dist-semana").textContent = `${distTotal.toFixed(2).replace(".", ",")} km`;
  document.getElementById("prog-tempo-semana").textContent = hMes > 0 ? `${hMes}h ${mMes}min` : `${minTotal}min`;
  document.getElementById("prog-elev-semana").textContent = `${Math.round(distTotal * 8.5)} m`;
  document.getElementById("prog-ctrl-tempo").textContent = `${minTotal} min`;
  document.getElementById("prog-tempo-mensal").textContent = `${hMes} h ${mMes} min`;
  document.getElementById("prog-meta-sugerida-txt").textContent = `${Math.min(2, hist.filter(t => (t.modalidade || "").toLowerCase().includes("corrida")).length)} / 2 corridas concluídas`;

  const seq = Math.min(8, Math.max(0, hist.length > 0 ? Math.ceil(hist.length / 2) : 0));
  document.getElementById("prog-sequencia-num").textContent = seq;
  document.getElementById("perfil-badge-sequencia").innerHTML = `🔥 <strong>${seq} semanas seguidas</strong>`;

  const reg = document.getElementById("registro-semanal");
  if (reg) reg.innerHTML = Array.from({ length: 7 }).map((_, i) => `<div class="dot-dia ${i < Math.min(7, hist.length) ? "fez" : ""}"></div>`).join("");

  const svg = document.getElementById("svg-grafico-12semanas");
  if (svg) {
    const vals = [6, 8, 18, 0, 10, 22, 9, 12, 7, Number(distTotal.toFixed(1)) || 5, 11, 7];
    const maxV = Math.max(25, ...vals);
    const pts = vals.map((v, i) => ({ x: 14 + (i / (vals.length - 1)) * 292, y: 104 - (v / maxV) * 86 }));
    const linha = pts.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(" ");
    const area = `${linha} L${pts[pts.length - 1].x},104 L${pts[0].x},104 Z`;
    const ultimo = pts[pts.length - 3];
    svg.innerHTML = `<defs><linearGradient id="grad-area-12s" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fc4c02" stop-opacity="0.35"/><stop offset="100%" stop-color="#fc4c02" stop-opacity="0.02"/></linearGradient></defs><path d="${area}" fill="url(#grad-area-12s)" /><path d="${linha}" fill="none" stroke="#fc4c02" stroke-width="2.5" stroke-linejoin="round" /><line x1="${ultimo.x}" y1="10" x2="${ultimo.x}" y2="104" stroke="#111827" stroke-width="1.2" opacity="0.45" />${pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="3.2" fill="#fff" stroke="#fc4c02" stroke-width="2" />`).join("")}<text x="68" y="122" font-size="10" fill="#6b7280">NOV</text><text x="155" y="122" font-size="10" fill="#6b7280">DEZ</text><text x="255" y="122" font-size="10" fill="#6b7280">JAN</text>`;
  }
}

// ==========================================
// 7. GPS DE ALTA PRECISÃO (FILTRO ANTI-RETA)
// ==========================================
const BANCO_EXERCICIOS = {
  peito: [{ nome: "Supino Reto com Barra", series: "4 x 8-10", dica: "Escápulas retraídas." }],
  costas: [{ nome: "Puxada Frontal", series: "4 x 8-12", dica: "Postura ereta." }],
  biceps: [{ nome: "Rosca Direta", series: "4 x 8-12", dica: "Sem balançar o tronco." }],
  triceps: [{ nome: "Tríceps Pulley", series: "4 x 10-12", dica: "Abra a corda no final." }],
  ombros: [{ nome: "Elevação Lateral", series: "4 x 12-15", dica: "Até a linha dos ombros." }],
  pernas: [{ nome: "Agachamento Livre", series: "4 x 8-10", dica: "Core firme." }],
  core: [{ nome: "Prancha Isométrica", series: "3 x 45-60s", dica: "Corpo alinhado." }]
};
function renderizarExerciciosSessao(grupos) {
  const c = document.getElementById("lista-exercicios");
  if (!c) return;
  c.innerHTML = grupos.map(g => `<h4 style="margin:8px 0 6px; color:var(--cor-laranja);">${g.toUpperCase()}</h4>` + (BANCO_EXERCICIOS[g] || []).map(ex => `<div class="card-exercicio"><h4>${ex.nome}</h4><p>${ex.series}</p><div class="dica">${ex.dica}</div></div>`).join("")).join("");
}

let mapa = null, mapaExplorar = null, polylineRota = null, marcadorPosicao = null, coordsRota = [], watchId = null, simInterval = null, distanciaKm = 0;

function inicializarMapaExplorar() {
  const div = document.getElementById("mapa-explorar");
  if (!div || typeof L === "undefined") return;
  if (!mapaExplorar) {
    mapaExplorar = L.map("mapa-explorar").setView([-15.838, -48.027], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(mapaExplorar);
  }
  setTimeout(() => mapaExplorar.invalidateSize(), 200);
}

function inicializarMapaGPS() {
  const div = document.getElementById("mapa-gps");
  if (!div || typeof L === "undefined") return;
  if (!mapa) {
    mapa = L.map("mapa-gps").setView([-15.838, -48.027], 16);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap", maxZoom: 19 }).addTo(mapa);
    polylineRota = L.polyline([], { color: "#fc4c02", weight: 5, lineCap: "round", lineJoin: "round" }).addTo(mapa);
  } else mapa.invalidateSize();
}

function atualizarMetricasGPS() {
  const d = document.getElementById("gps-distancia"), p = document.getElementById("gps-pace");
  if (!d || !p) return;
  d.textContent = `${distanciaKm.toFixed(2)} km`;
  const segKm = distanciaKm > 0 ? Math.round(sessaoSegundos / distanciaKm) : 0;
  p.textContent = `${Math.floor(segKm / 60)}:${String(segKm % 60).padStart(2, "0")} /km`;
}

function iniciarGPS() {
  const status = document.getElementById("gps-status");
  coordsRota = [];
  distanciaKm = 0;
  if (polylineRota) polylineRota.setLatLngs([]);
  if (!navigator.geolocation) {
    if (status) status.textContent = "GPS não suportado neste dispositivo.";
    return;
  }
  if (status) status.textContent = "Buscando sinal de satélite de alta precisão...";

  watchId = navigator.geolocation.watchPosition(
    pos => {
      if (sessaoPausada) return;
      const { latitude: lat, longitude: lng, accuracy } = pos.coords;

      // Descarta leituras imprecisas (ex: torre de celular / Wi-Fi) para evitar retas em curvas
      if (accuracy && accuracy > 25 && coordsRota.length > 0) {
        if (status) status.textContent = `Aguardando satélite preciso (±${Math.round(accuracy)}m)...`;
        return;
      }

      if (coordsRota.length > 0) {
        const ant = coordsRota[coordsRota.length - 1];
        const trechoKm = calcularDistanciaKm(ant[0], ant[1], lat, lng);
        // Captura a cada 2 metros (0.002 km) para desenhar curvas com fidelidade
        if (trechoKm >= 0.002) {
          distanciaKm += trechoKm;
          coordsRota.push([lat, lng]);
        }
      } else {
        coordsRota.push([lat, lng]);
      }

      if (mapa) {
        if (!marcadorPosicao) {
          marcadorPosicao = L.circleMarker([lat, lng], { radius: 7, color: "#fff", weight: 2, fillColor: "#fc4c02", fillOpacity: 1 }).addTo(mapa);
        } else {
          marcadorPosicao.setLatLng([lat, lng]);
        }
        polylineRota.setLatLngs(coordsRota);
        mapa.setView([lat, lng], 17);
      }

      if (status) {
        status.textContent = `GPS preciso • ±${Math.round(accuracy || 0)}m • ${coordsRota.length} pts`;
      }
    },
    () => {
      if (status) status.textContent = "Sinal de GPS fraco — vá para local aberto.";
    },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
  );
}

function simularTreino() {
  pararGPS();
  coordsRota = [[-15.838, -48.027]];
  distanciaKm = 0;
  let angulo = 0;
  simInterval = setInterval(() => {
    if (sessaoPausada) return;
    const ant = coordsRota[coordsRota.length - 1];
    angulo += 0.25;
    const nLat = ant[0] + Math.sin(angulo) * 0.00035 + 0.0002;
    const nLng = ant[1] + Math.cos(angulo) * 0.00035;
    distanciaKm += calcularDistanciaKm(ant[0], ant[1], nLat, nLng);
    coordsRota.push([nLat, nLng]);
    if (polylineRota && mapa) { polylineRota.setLatLngs(coordsRota); mapa.setView([nLat, nLng], 16); }
  }, 800);
}

function pararGPS() { if (watchId !== null) navigator.geolocation.clearWatch(watchId); watchId = null; clearInterval(simInterval); }
function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371, dLat = (lat2 - lat1) * Math.PI / 180, dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function abrirModalRelive() { document.getElementById("modal-relive").style.display = "flex"; atualizarIcones(); }
function fecharModalRelive() { document.getElementById("modal-relive").style.display = "none"; }
function gerarVideoRelive() { alert("Geração de vídeo HD mantida no canvas!"); }

const APPS_PARCEIROS = [
  { nome: "Garmin Connect", icone: "watch", sub: "Exportação .GPX e Bluetooth BLE", url: "https://connect.garmin.com/" },
  { nome: "Xiaomi (Mi Fitness)", icone: "activity", sub: "Transmissão FC e exportação", url: "https://play.google.com/store/apps/details?id=com.xiaomi.wearable" },
  { nome: "Da Fit / Imense", icone: "smartphone", sub: "Sincronização via app oficial", url: "https://play.google.com/store/apps/details?id=com.crrepa.band.dafit" }
];
function renderizarAppsParceiros() {
  const c = document.getElementById("lista-apps-parceiros");
  if (!c) return;
  c.innerHTML = APPS_PARCEIROS.map(app => `<div class="item-grupo"><div class="parceiro-info"><span class="parceiro-icone"><i data-lucide="${app.icone}"></i></span><div><strong>${app.nome}</strong><small>${app.sub}</small></div></div><a href="${app.url}" target="_blank" rel="noopener" class="btn-secundario-mini">Abrir</a></div>`).join("");
  atualizarIcones();
}
function abrirModalQRCode(titulo, url, desc) {
  const urlFinal = url && url.startsWith("http") ? url : window.location.href;
  document.getElementById("img-qrcode").src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(urlFinal)}`;
  document.getElementById("qrcode-titulo").innerHTML = `<i data-lucide="qr-code" class="icone-inline laranja"></i> ${titulo}`;
  document.getElementById("qrcode-desc").textContent = desc || "Aponte a câmera do celular para abrir.";
  document.getElementById("qrcode-link").href = urlFinal;
  document.getElementById("modal-qrcode").style.display = "flex";
  atualizarIcones();
}
function fecharModalQRCode() { document.getElementById("modal-qrcode").style.display = "none"; }

document.addEventListener("DOMContentLoaded", () => {
  verificarLogin();
  renderizarFeed();
  renderizarCategoriasModalidades();
  renderizarAppsParceiros();
  atualizarPerfil();
  atualizarIcones();
});