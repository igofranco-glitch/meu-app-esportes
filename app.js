// ==========================================
// 1. NAVEGAÇÃO ENTRE ABAS PRINCIPAIS
// ==========================================
function trocarAba(aba) {
  const secMusc = document.getElementById("modulo-musculacao");
  const secGps = document.getElementById("modulo-gps");
  const secDesemp = document.getElementById("modulo-desempenho");

  const btnMusc = document.getElementById("btn-aba-musculacao");
  const btnGps = document.getElementById("btn-aba-gps");
  const btnDesemp = document.getElementById("btn-aba-desempenho");

  if (secMusc) secMusc.style.display = aba === "musculacao" ? "block" : "none";
  if (secGps) secGps.style.display = aba === "gps" ? "block" : "none";
  if (secDesemp) secDesemp.style.display = aba === "desempenho" ? "block" : "none";

  [btnMusc, btnGps, btnDesemp].forEach(b => b && b.classList.remove("ativa"));
  if (aba === "musculacao" && btnMusc) btnMusc.classList.add("ativa");
  if (aba === "gps" && btnGps) {
    btnGps.classList.add("ativa");
    setTimeout(inicializarMapaGPS, 150);
  }
  if (aba === "desempenho" && btnDesemp) {
    btnDesemp.classList.add("ativa");
    atualizarAbaDesempenho();
  }
}

// ==========================================
// 2. MUSCULAÇÃO: EXERCÍCIOS COMPLETOS + EXPANSÃO
// ==========================================
const BANCO_EXERCICIOS = {
  peito: [
    // Principais (visíveis)
    { nome: "Supino Reto com Barra", series: "4 x 8-10", dica: "Escápulas retraídas e desça a barra até a linha do peito." },
    { nome: "Supino Inclinado com Halteres", series: "3 x 10-12", dica: "Foco no peitoral superior; controle a descida." },
    { nome: "Crucifixo na Polia (Crossover)", series: "3 x 12-15", dica: "Leve flexão nos cotovelos durante todo o arco." },
    // Extras (expandíveis)
    { nome: "Supino Reto com Halteres", series: "3 x 10-12", dica: "Permite maior amplitude que a barra." },
    { nome: "Supino Inclinado com Barra", series: "4 x 8-10", dica: "Banco entre 30° e 45° para não sobrecarregar o ombro." },
    { nome: "Supino Declinado com Barra ou Halteres", series: "3 x 10-12", dica: "Foco na porção inferior do peitoral." },
    { nome: "Supino na Máquina (Articulado/Reto)", series: "3 x 10-12", dica: "Ótimo para ir até a falha com segurança." },
    { nome: "Supino Inclinado na Máquina", series: "3 x 10-12", dica: "Mantenha os ombros baixos e apoiados no banco." },
    { nome: "Crucifixo Reto com Halteres", series: "3 x 12", dica: "Alongue bem na descida sem forçar a articulação do ombro." },
    { nome: "Crucifixo Inclinado com Halteres", series: "3 x 12", dica: "Combine alongamento e contração no topo." },
    { nome: "Voador / Peck Deck (Máquina)", series: "3 x 12-15", dica: "Segure 1 segundo no pico de contração." },
    { nome: "Crossover Polia Baixa (de baixo p/ cima)", series: "3 x 12-15", dica: "Excelente ênfase no peitoral superior." },
    { nome: "Crossover Polia Alta (de cima p/ baixo)", series: "3 x 12-15", dica: "Direciona o esforço para a parte inferior do peito." },
    { nome: "Flexão de Braços Tradicional", series: "3 x até a falha", dica: "Corpo alinhado e cotovelos a 45° do tronco." },
    { nome: "Flexão Declinada (pés elevados)", series: "3 x 12-15", dica: "Aumenta a carga no peitoral superior e ombros." },
    { nome: "Paralelas (foco peitoral)", series: "3 x 8-12", dica: "Incline o tronco levemente à frente ao descer." },
    { nome: "Pullover com Halter", series: "3 x 12", dica: "Expande a caixa torácica e recruta peitoral e dorsal." }
  ],

  biceps: [
    // Principais (visíveis)
    { nome: "Rosca Direta (Barra Reta ou W)", series: "4 x 8-12", dica: "Evite balançar o tronco; a barra W alivia os punhos." },
    { nome: "Rosca Alternada com Supinação", series: "3 x 10-12", dica: "Gire o punho na subida para recrutamento máximo." },
    { nome: "Rosca Martelo com Halteres", series: "3 x 12", dica: "Trabalha braquial e antebraço." },
    // Extras (expandíveis)
    { nome: "Rosca Scott com Barra W", series: "3 x 10-12", dica: "Isola bem o bíceps impedindo impulso do corpo." },
    { nome: "Rosca Scott na Máquina", series: "3 x 12", dica: "Mantenha tensão constante no movimento." },
    { nome: "Rosca Concentrada", series: "3 x 10-12 (cada braço)", dica: "Apoie o cotovelo na parte interna da coxa." },
    { nome: "Rosca Inclinada com Halteres", series: "3 x 10-12", dica: "Alongamento intenso da cabeça longa do bíceps." },
    { nome: "Rosca Direta na Polia Baixa (Barra Reta/W)", series: "3 x 12", dica: "Resistência contínua em toda a amplitude." },
    { nome: "Rosca Martelo na Polia (Corda)", series: "3 x 12-15", dica: "Foco em espessura de braço e antebraço." },
    { nome: "Rosca Aranha (Spider Curl)", series: "3 x 10-12", dica: "Peito apoiado no banco inclinado para isolamento total." },
    { nome: "Rosca 21 (Barra)", series: "3 x 21", dica: "7 repetições embaixo, 7 em cima e 7 completas." },
    { nome: "Rosca Zottman", series: "3 x 10-12", dica: "Sobe supinado, gira no topo e desce pronado." },
    { nome: "Rosca Inversa (Pegada Pronada)", series: "3 x 12-15", dica: "Fortalece antebraço e braquiorradial." },
    { nome: "Rosca Unilateral na Polia Alta (Duplo Bíceps)", series: "3 x 12-15", dica: "Ótimo pico de contração." }
  ],

  triceps: [
    // Principais (visíveis)
    { nome: "Tríceps Pulley (Corda)", series: "4 x 10-12", dica: "Abra a corda no final para máxima contração." },
    { nome: "Tríceps Testa com Barra W", series: "3 x 10-12", dica: "Mantenha os cotovelos fixos e apontados para cima." },
    { nome: "Mergulho no Banco ou Paralelas", series: "3 x 10-12", dica: "Desça com controle mantendo o tronco próximo." },
    // Extras (expandíveis)
    { nome: "Tríceps Pulley (Barra Reta ou V)", series: "3 x 10-12", dica: "Permite cargas maiores que a corda." },
    { nome: "Tríceps Francês com Halter (Unilateral)", series: "3 x 10-12", dica: "Excelente alongamento da cabeça longa." },
    { nome: "Tríceps Francês na Polia (Corda)", series: "3 x 12", dica: "Mantenha o tronco inclinado à frente e cotovelos firmes." },
    { nome: "Tríceps Coice com Halter", series: "3 x 12-15", dica: "Mantenha o cotovelo alto e estenda completamente." },
    { nome: "Tríceps Coice na Polia", series: "3 x 12-15", dica: "Tensão constante durante todo o movimento." },
    { nome: "Supino Fechado", series: "4 x 8-10", dica: "Pegada na largura dos ombros; ótimo exercício composto." },
    { nome: "Tríceps Máquina (Extensão)", series: "3 x 12", dica: "Estabilidade total para focar apenas no tríceps." },
    { nome: "Flexão Diamante (Mãos juntas)", series: "3 x até a falha", dica: "Excelente variação com peso corporal." },
    { nome: "Tríceps Unilateral na Polia (Pegada Inversa)", series: "3 x 12", dica: "Trabalha a cabeça medial com foco e controle." }
  ],

  ombros: [
    // Principais (visíveis)
    { nome: "Desenvolvimento com Halteres", series: "4 x 8-12", dica: "Suba sem travar totalmente os cotovelos no topo." },
    { nome: "Elevação Lateral com Halteres", series: "4 x 12-15", dica: "Eleve até a linha dos ombros com controle." },
    { nome: "Crucifixo Inverso (Posterior de Ombro)", series: "3 x 12-15", dica: "Foco na parte posterior e postura." },
    // Extras (expandíveis)
    { nome: "Desenvolvimento Militar com Barra", series: "4 x 8-10", dica: "Core bem contraído para proteger a lombar." },
    { nome: "Desenvolvimento Arnold", series: "3 x 10-12", dica: "Gira os punhos durante a subida para ativação completa." },
    { nome: "Desenvolvimento na Máquina", series: "3 x 10-12", dica: "Seguro para progredir carga." },
    { nome: "Elevação Lateral na Polia", series: "3 x 12-15", dica: "Tensão desde o início do movimento." },
    { nome: "Elevação Lateral na Máquina", series: "3 x 12-15", dica: "Isolamento limpo do deltoide medial." },
    { nome: "Elevação Frontal com Halteres ou Anilha", series: "3 x 12", dica: "Evite jogar o corpo para trás." },
    { nome: "Elevação Frontal na Polia (Corda)", series: "3 x 12", dica: "Excelente para deltoide anterior." },
    { nome: "Face Pull na Polia", series: "3 x 15", dica: "Saúde dos ombros, manguito e posterior." },
    { nome: "Remada Alta (Barra ou Polia)", series: "3 x 10-12", dica: "Pegada um pouco mais aberta que os ombros." },
    { nome: "Encolhimento com Halteres (Trapézio)", series: "4 x 12-15", dica: "Suba os ombros verticalmente, sem girar." },
    { nome: "Encolhimento com Barra", series: "3 x 12-15", dica: "Segure 1 segundo no topo." }
  ],

  costas: [
    // Principais (visíveis)
    { nome: "Puxada Frontal na Polia (Aberta)", series: "4 x 8-12", dica: "Puxe em direção ao peito mantendo a postura ereta." },
    { nome: "Remada Curvada com Barra", series: "4 x 8-10", dica: "Tronco firme e aproxime as escápulas no final." },
    { nome: "Remada Unilateral (Serrote)", series: "3 x 10-12", dica: "Puxe o halter em direção ao quadril." },
    // Extras (expandíveis)
    { nome: "Barra Fixa (Pegada Pronada)", series: "4 x até a falha", dica: "Exercício rei para largura das costas." },
    { nome: "Barra Fixa Supinada (Chin-up)", series: "3 x até a falha", dica: "Maior auxílio do bíceps e dorsal inferior." },
    { nome: "Gráviton (Barra Fixa Assistida)", series: "3 x 10-12", dica: "Ótimo para ganhar força e controle na barra." },
    { nome: "Puxada Supinada ou Triângulo (Polia)", series: "3 x 10-12", dica: "Alongamento e foco no miolo/inferior das dorsais." },
    { nome: "Remada Baixa na Polia (Triângulo)", series: "3 x 10-12", dica: "Mantenha a coluna reta sem balançar." },
    { nome: "Remada Cavalinho (Barra T)", series: "4 x 8-10", dica: "Excelente para densidade das costas." },
    { nome: "Remada na Máquina Articulada", series: "3 x 10-12", dica: "Peito apoiado reduz sobrecarga na lombar." },
    { nome: "Pulldown na Polia (Braços Estendidos)", series: "3 x 12-15", dica: "Isola muito bem o grande dorsal." },
    { nome: "Levantamento Terra", series: "3 x 6-8", dica: "Técnica rigorosa e coluna neutra sempre." },
    { nome: "Extensão Lombar (Banco Romano)", series: "3 x 12-15", dica: "Fortalece eretores da espinha." }
  ],

  pernas: [
    // Principais (visíveis)
    { nome: "Agachamento Livre com Barra", series: "4 x 8-10", dica: "Core firme e joelhos alinhados com a ponta dos pés." },
    { nome: "Leg Press 45°", series: "4 x 10-12", dica: "Não trave os joelhos no topo do movimento." },
    { nome: "Cadeira Extensora", series: "3 x 12-15", dica: "Segure 1 segundo na contração máxima." },
    // Extras (expandíveis)
    { nome: "Agachamento no Smith", series: "3 x 10-12", dica: "Estabilidade extra para focar em quadríceps." },
    { nome: "Agachamento Búlgaro", series: "3 x 10 (cada perna)", dica: "Ótimo para força unilateral e glúteos." },
    { nome: "Agachamento Sumô (Halter ou Barra)", series: "3 x 12", dica: "Foco em adutores e glúteos." },
    { nome: "Hack Squat (Máquina)", series: "3 x 10-12", dica: "Desça com controle e empurre com o pé inteiro." },
    { nome: "Afundo / Passada com Halteres", series: "3 x 10 (cada perna)", dica: "Excelente para equilíbrio e corredores." },
    { nome: "Mesa Flexora (Posterior)", series: "4 x 10-12", dica: "Mantenha o quadril pressionado no banco." },
    { nome: "Cadeira Flexora (Posterior)", series: "3 x 12", dica: "Ótima ativação de isquiotibiais." },
    { nome: "Stiff com Barra ou Halteres", series: "4 x 8-10", dica: "Desça levando o quadril para trás e coluna reta." },
    { nome: "Elevação Pélvica com Barra (Hip Thrust)", series: "4 x 10-12", dica: "Melhor exercício isolado para glúteos." },
    { nome: "Cadeira Abdutora", series: "3 x 15", dica: "Fortalece glúteo médio (essencial na corrida)." },
    { nome: "Cadeira Adutora", series: "3 x 15", dica: "Trabalha a parte interna da coxa." },
    { nome: "Panturrilha em Pé (Máquina/Degrau)", series: "4 x 15-20", dica: "Amplitude total: alonga embaixo e sobe tudo." },
    { nome: "Panturrilha Sentado (Máquina)", series: "3 x 15-20", dica: "Maior foco no músculo sóleo." }
  ],

  core: [
    // Principais (visíveis)
    { nome: "Prancha Isométrica", series: "3 x 45-60s", dica: "Corpo alinhado sem deixar o quadril cair." },
    { nome: "Abdominal Infra (Elevação de Pernas)", series: "3 x 12-15", dica: "Controle a descida para proteger a lombar." },
    { nome: "Abdominal Supra na Polia (Corda)", series: "3 x 12-15", dica: "Enrole o tronco aproximando as costelas do quadril." },
    // Extras (expandíveis)
    { nome: "Prancha Lateral (Isométrica)", series: "3 x 30-45s (cada lado)", dica: "Fortalece oblíquos e estabilização." },
    { nome: "Abdominal Supra no Solo (Crunch)", series: "3 x 15-20", dica: "Expire na subida e evite puxar o pescoço." },
    { nome: "Abdominal Bicicleta", series: "3 x 20 (alternados)", dica: "Excelente para oblíquos e coordenação." },
    { nome: "Elevação de Pernas na Barra Fixa", series: "3 x 10-12", dica: "Evite balançar o corpo." },
    { nome: "Abdominal Remador", series: "3 x 15", dica: "Trabalha o abdômen de forma dinâmica." },
    { nome: "Roda Abdominal (Ab Wheel)", series: "3 x 10-12", dica: "Mantenha a lombar firme durante toda a extensão." },
    { nome: "Russian Twist (Giro Russo)", series: "3 x 20", dica: "Pode ser feito com anilha ou peso corporal." },
    { nome: "Dead Bug (Inseto Morto)", series: "3 x 10 (cada lado)", dica: "Ótimo para estabilidade de coluna e corredores." },
    { nome: "Escalador (Mountain Climber)", series: "3 x 30s", dica: "Core firme + estímulo cardiovascular." },
    { nome: "Vácuo Abdominal", series: "3 x 20s", dica: "Ativa o transverso do abdômen." }
  ]
};

function renderizarCardExercicio(ex, grupo, i) {
  const chaveCarga = `carga_${grupo}_${i}`;
  const cargaSalva = localStorage.getItem(chaveCarga) || "";
  return `
    <div class="card-exercicio">
      <h4>${ex.nome}</h4>
      <p><strong>Séries:</strong> ${ex.series}</p>
      <div class="dica">💡 ${ex.dica}</div>
      <div class="controle-carga">
        <label>Última carga (kg):</label>
        <input type="number" id="input-${chaveCarga}" value="${cargaSalva}" placeholder="Ex: 20">
        <button onclick="salvarCarga('${chaveCarga}')">Salvar</button>
        <span id="msg-${chaveCarga}" class="msg-salvo"></span>
      </div>
    </div>
  `;
}

function renderizarTreino(grupo) {
  const container = document.getElementById("lista-exercicios");
  if (!container) return;

  const lista = BANCO_EXERCICIOS[grupo] || [];
  const limiteVisivel = 3;
  const principais = lista.slice(0, limiteVisivel);
  const extras = lista.slice(limiteVisivel);

  // Destaca o botão do grupo clicado
  document.querySelectorAll(".botoes-grupos button").forEach(btn => {
    btn.classList.remove("ativo");
    if (btn.getAttribute("onclick")?.includes(`'${grupo}'`)) {
      btn.classList.add("ativo");
    }
  });

  // Renderiza os 3 principais + botão recolhível com seta para os demais
  let html = principais.map((ex, i) => renderizarCardExercicio(ex, grupo, i)).join("");

  if (extras.length > 0) {
    const htmlExtras = extras.map((ex, idx) => renderizarCardExercicio(ex, grupo, idx + limiteVisivel)).join("");
    const nomeGrupo = grupo.charAt(0).toUpperCase() + grupo.slice(1);
    html += `
      <details class="exercicios-extras">
        <summary>
          <span>Ver mais ${extras.length} exercícios de ${nomeGrupo}</span>
          <span class="seta-expandir">▼</span>
        </summary>
        <div class="lista-extras">
          ${htmlExtras}
        </div>
      </details>
    `;
  }

  container.innerHTML = html;

  // Acende os músculos correspondentes na figurinha SVG e atualiza o volume
  destacarMusculoNoMapa(grupo);
  atualizarVolumeTotal();
}

function salvarCarga(chave) {
  const input = document.getElementById(`input-${chave}`);
  const msg = document.getElementById(`msg-${chave}`);
  if (!input) return;

  localStorage.setItem(chave, input.value);
  if (msg) {
    msg.textContent = "Salvo!";
    setTimeout(() => (msg.textContent = ""), 1500);
  }
  atualizarVolumeTotal();
}

function destacarMusculoNoMapa(grupo) {
  // Remove destaque de todos os músculos
  document.querySelectorAll("svg .musculo").forEach(el => {
    el.classList.remove("ativo");
  });

  // Acende apenas os músculos do grupo selecionado
  const alvos = document.querySelectorAll(`svg .musc-${grupo}`);
  alvos.forEach(el => {
    el.classList.add("ativo");
  });

  // Atualiza legenda abaixo do mapa
  const legenda = document.getElementById("legenda-mapa");
  if (legenda) {
    const nomes = {
      peito: "Peito",
      biceps: "Bíceps",
      triceps: "Tríceps",
      ombros: "Ombros",
      costas: "Costas / Dorsais",
      pernas: "Pernas / Glúteos",
      core: "Abdômen / Core"
    };
    legenda.textContent = `Músculo Ativado: ${nomes[grupo] || grupo}`;
  }
}

function atualizarVolumeTotal() {
  let volumeTotal = 0;
  for (let i = 0; i < localStorage.length; i++) {
    const chave = localStorage.key(i);
    if (chave && chave.startsWith("carga_")) {
      const carga = parseFloat(localStorage.getItem(chave)) || 0;
      volumeTotal += carga * 30; // estimativa 3x10 repetições
    }
  }
  const elVol = document.getElementById("musc-volume");
  if (elVol && volumeTotal > 0) {
    elVol.textContent = volumeTotal.toLocaleString("pt-BR") + " kg";
  }
}

// ==========================================
// 3. CRONÔMETRO DE DESCANSO
// ==========================================
let timerInterval = null;
let segundosRestantes = 0;

function formatarSegundos(seg) {
  const m = String(Math.floor(seg / 60)).padStart(2, "0");
  const s = String(seg % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function iniciarDescanso(segundos) {
  const display = document.getElementById("display-timer");
  clearInterval(timerInterval);
  segundosRestantes = segundos;
  if (display) display.textContent = formatarSegundos(segundosRestantes);

  timerInterval = setInterval(() => {
    segundosRestantes--;
    if (display) display.textContent = formatarSegundos(Math.max(0, segundosRestantes));
    if (segundosRestantes <= 0) {
      clearInterval(timerInterval);
      if (display) display.textContent = "00:00";
    }
  }, 1000);
}

function pararDescanso() {
  clearInterval(timerInterval);
}

// ==========================================
// 4. RASTREAMENTO GPS (LEAFLET) & SIMULADOR
// ==========================================
let mapa = null;
let polylineRota = null;
let marcadorPosicao = null;
let coordsRota = [];
let watchId = null;
let gpsInterval = null;
let tempoGpsSeg = 0;
let distanciaKm = 0;
let simInterval = null;

function inicializarMapaGPS() {
  const divMapa = document.getElementById("mapa-gps");
  if (!divMapa || typeof L === "undefined") return;

  if (!mapa) {
    mapa = L.map("mapa-gps").setView([-15.793889, -47.882778], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap"
    }).addTo(mapa);
    polylineRota = L.polyline([], { color: "#0284c7", weight: 5 }).addTo(mapa);
  } else {
    mapa.invalidateSize();
  }
}

function atualizarMetricasGPS() {
  const modalidade = document.getElementById("seletor-modalidade")?.value || "Corrida";
  const elTempo = document.getElementById("gps-tempo");
  const elDist = document.getElementById("gps-distancia");
  const elLabelRitmo = document.getElementById("label-ritmo");
  const elPace = document.getElementById("gps-pace");

  if (elTempo) elTempo.textContent = formatarSegundos(tempoGpsSeg);

  if (modalidade === "Natação") {
    const metros = Math.round(distanciaKm * 1000);
    if (elDist) elDist.textContent = `${metros} m`;
    if (elLabelRitmo) elLabelRitmo.textContent = "Ritmo /100m";
    const pace100 = metros > 0 ? (tempoGpsSeg / (metros / 100)) : 0;
    if (elPace) elPace.textContent = `${formatarSegundos(Math.round(pace100))} /100m`;
  } else {
    if (elDist) elDist.textContent = `${distanciaKm.toFixed(2)} km`;
    if (elLabelRitmo) elLabelRitmo.textContent = modalidade === "Ciclismo" ? "Vel. Méd" : "Pace";
    if (modalidade === "Ciclismo") {
      const vel = tempoGpsSeg > 0 ? (distanciaKm / (tempoGpsSeg / 3600)) : 0;
      if (elPace) elPace.textContent = `${vel.toFixed(1)} km/h`;
    } else {
      const paceSeg = distanciaKm > 0 ? (tempoGpsSeg / distanciaKm) : 0;
      if (elPace) elPace.textContent = `${formatarSegundos(Math.round(paceSeg))} /km`;
    }
  }
}

function iniciarGPS() {
  inicializarMapaGPS();
  const status = document.getElementById("gps-status");
  if (!navigator.geolocation) {
    if (status) status.textContent = "GPS não suportado neste navegador.";
    return;
  }

  pararGPS();
  coordsRota = [];
  tempoGpsSeg = 0;
  distanciaKm = 0;
  if (polylineRota) polylineRota.setLatLngs([]);
  if (marcadorPosicao && mapa) {
    mapa.removeLayer(marcadorPosicao);
    marcadorPosicao = null;
  }
  if (status) status.textContent = "Buscando sinal de GPS...";

  gpsInterval = setInterval(() => {
    tempoGpsSeg++;
    atualizarMetricasGPS();
  }, 1000);

  watchId = navigator.geolocation.watchPosition(
    pos => {
      const lat = pos.coords.latitude;
      const lng = pos.coords.longitude;
      const precisao = Math.round(pos.coords.accuracy || 0);

      if (coordsRota.length > 0) {
        const ant = coordsRota[coordsRota.length - 1];
        const trecho = calcularDistanciaKm(ant[0], ant[1], lat, lng);
        if (trecho >= 0.003) {
          distanciaKm += trecho;
          coordsRota.push([lat, lng]);
        }
      } else {
        coordsRota.push([lat, lng]);
      }

      if (mapa) {
        if (!marcadorPosicao) {
          marcadorPosicao = L.circleMarker([lat, lng], {
            radius: 7,
            color: "#ffffff",
            weight: 2,
            fillColor: "#0284c7",
            fillOpacity: 1
          }).addTo(mapa);
        } else {
          marcadorPosicao.setLatLng([lat, lng]);
        }
        polylineRota.setLatLngs(coordsRota);
        mapa.setView([lat, lng], 16);
      }

      if (status) status.textContent = `GPS ativo • Precisão: ±${precisao} m (${coordsRota.length} pts)`;
      atualizarMetricasGPS();
    },
    err => {
      if (status) {
        if (err.code === 1) status.textContent = "Permissão de localização negada. Ative no navegador.";
        else if (err.code === 2) status.textContent = "Sinal de GPS indisponível no momento.";
        else status.textContent = "Tempo esgotado ao buscar GPS. Tente em área aberta.";
      }
    },
    { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 }
  );
}

function simularTreino() {
  inicializarMapaGPS();
  pararGPS();
  coordsRota = [[-15.793889, -47.882778]];
  tempoGpsSeg = 0;
  distanciaKm = 0;
  if (polylineRota) polylineRota.setLatLngs(coordsRota);
  const status = document.getElementById("gps-status");
  if (status) status.textContent = "Simulando treino...";

  simInterval = setInterval(() => {
    tempoGpsSeg += 10;
    const ultimo = coordsRota[coordsRota.length - 1];
    const novoLat = ultimo[0] + 0.00045;
    const novoLng = ultimo[1] + 0.00035;
    distanciaKm += calcularDistanciaKm(ultimo[0], ultimo[1], novoLat, novoLng);
    coordsRota.push([novoLat, novoLng]);
    if (polylineRota && mapa) {
      polylineRota.setLatLngs(coordsRota);
      mapa.setView([novoLat, novoLng], 15);
    }
    atualizarMetricasGPS();
  }, 1000);
}

function pararGPS() {
  if (watchId !== null) navigator.geolocation.clearWatch(watchId);
  watchId = null;
  clearInterval(gpsInterval);
  clearInterval(simInterval);
  const status = document.getElementById("gps-status");
  if (status) status.textContent = "Treino pausado / finalizado.";
}

function salvarTreinoGPS() {
  const modalidade = document.getElementById("seletor-modalidade")?.value || "Corrida";
  if (distanciaKm <= 0 && tempoGpsSeg <= 0) {
    alert("Inicie ou simule um treino antes de salvar.");
    return;
  }
  const historico = JSON.parse(localStorage.getItem("historico_gps") || "[]");
  historico.unshift({
    data: new Date().toLocaleDateString("pt-BR"),
    modalidade,
    distanciaKm: Number(distanciaKm.toFixed(2)),
    tempoSeg: tempoGpsSeg
  });
  localStorage.setItem("historico_gps", JSON.stringify(historico));
  alert(`Treino de ${modalidade} salvo!`);
}

function mostrarHeatmap() {
  alert("Rota atual destacada no mapa!");
}

function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ==========================================
// 5. DESEMPENHO, METAS E HISTÓRICO
// ==========================================
function salvarMetaMensal() {
  const val = parseFloat(document.getElementById("meta-mensal-km")?.value) || 100;
  localStorage.setItem("meta_mensal_km", val);
  atualizarAbaDesempenho();
}

function atualizarAbaDesempenho() {
  const historico = JSON.parse(localStorage.getItem("historico_gps") || "[]");
  const meta = parseFloat(localStorage.getItem("meta_mensal_km")) || 100;
  const totalKm = historico.reduce((acc, t) => acc + (t.distanciaKm || 0), 0);
  const pct = Math.min(100, Math.round((totalKm / meta) * 100));

  const inputMeta = document.getElementById("meta-mensal-km");
  if (inputMeta) inputMeta.value = meta;

  const barra = document.getElementById("barra-meta");
  if (barra) barra.style.width = `${pct}%`;

  const textoMeta = document.getElementById("texto-meta");
  if (textoMeta) textoMeta.textContent = `${totalKm.toFixed(2)} / ${meta} km (${pct}%)`;

  const resumo = document.getElementById("resumo-estatisticas");
  if (resumo) {
    resumo.innerHTML = `
      <strong>Total de treinos registrados:</strong> ${historico.length}<br>
      <strong>Distância acumulada:</strong> ${totalKm.toFixed(2)} km
    `;
  }

  const listaHist = document.getElementById("lista-historico-gps");
  if (listaHist) {
    listaHist.innerHTML = historico.length
      ? historico.map(t => `
          <div class="ultimo-treino">
            <span>${t.data} • <strong>${t.modalidade}</strong></span>
            <strong>${t.modalidade === "Natação" ? Math.round(t.distanciaKm * 1000) + " m" : t.distanciaKm + " km"}</strong>
          </div>
        `).join("")
      : `<p class="label-suave">Nenhum treino registrado ainda.</p>`;
  }
}

// ==========================================
// 6. INICIALIZAÇÃO AUTOMÁTICA
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  renderizarTreino("peito");
  atualizarAbaDesempenho();
});