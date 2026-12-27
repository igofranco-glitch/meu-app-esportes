// ==========================================
// 1. BANCO DE DADOS COMPLETO (Musculação + Cardio)
// ==========================================
const treinoMusculacao = {
  peito: {
    titulo: "Peito",
    exercicios: [
      {
        nome: "Supino Reto com Barra",
        series: "4 x 10-12",
        dica: "Mantenha as escápulas retraídas (ombros encaixados no banco) e desça a barra até a linha média do peitoral."
      },
      {
        nome: "Supino Inclinado com Halteres",
        series: "3 x 12",
        dica: "Banco a 30° ou 45°. Controle a descida alongando o peitoral superior e suba sem bater os halteres."
      },
      {
        nome: "Crucifixo na Polia (Cross Over)",
        series: "3 x 15",
        dica: "Mantenha uma leve flexão nos cotovelos e foque em aproximar os antebraços à frente do corpo."
      }
    ]
  },
  biceps: {
    titulo: "Bíceps",
    exercicios: [
      {
        nome: "Rosca Direta com Barra",
        series: "3 x 12",
        dica: "Mantenha os cotovelos fixos ao lado do tronco e evite jogar o corpo para trás."
      },
      {
        nome: "Rosca Alternada com Halteres",
        series: "3 x 12 (cada braço)",
        dica: "Gire o punho suavemente na subida (supinação) para contrair bem o bíceps."
      },
      {
        nome: "Rosca Martelo com Halteres",
        series: "3 x 12",
        dica: "Com as palmas voltadas uma para a outra, foque no movimento controlado para trabalhar também o antebraço."
      }
    ]
  },
  triceps: {
    titulo: "Tríceps",
    exercicios: [
      {
        nome: "Tríceps Corda na Polia",
        series: "4 x 12-15",
        dica: "Estenda totalmente os cotovelos e abra levemente a corda no final do movimento."
      },
      {
        nome: "Tríceps Testa com Barra W",
        series: "3 x 12",
        dica: "Desça a barra de forma controlada em direção à testa, mantendo os cotovelos apontados para cima."
      },
      {
        nome: "Tríceps Francês com Halter",
        series: "3 x 12",
        dica: "Segure o halter atrás da cabeça e estenda os braços para cima sem abrir muito os cotovelos."
      }
    ]
  },
  ombros: {
    titulo: "Ombros",
    exercicios: [
      {
        nome: "Desenvolvimento com Halteres",
        series: "4 x 10",
        dica: "Mantenha os cotovelos levemente à frente da linha do tronco para proteger a articulação do ombro."
      },
      {
        nome: "Elevação Lateral",
        series: "4 x 12-15",
        dica: "Suba os braços até a altura dos ombros, controlando a descida sem usar impulso da lombar."
      },
      {
        nome: "Elevação Frontal",
        series: "3 x 12",
        dica: "Suba o peso até a linha dos olhos com o abdômen firme para estabilizar o corpo."
      }
    ]
  },
  costas: {
    titulo: "Costas",
    exercicios: [
      {
        nome: "Puxada Alta Aberta",
        series: "4 x 10-12",
        dica: "Puxe a barra em direção ao peitoral superior, inclinando levemente o tronco e estufando o peito."
      },
      {
        nome: "Remada Curvada com Barra",
        series: "4 x 10",
        dica: "Coluna reta e abdômen contraído. Puxe a barra em direção ao umbigo fechando as escápulas."
      },
      {
        nome: "Remada Baixa no Triângulo",
        series: "3 x 12",
        dica: "Evite balançar a lombar; concentre a força em trazer os cotovelos rente ao corpo."
      }
    ]
  },
  pernas: {
    titulo: "Pernas",
    exercicios: [
      {
        nome: "Agachamento Livre",
        series: "4 x 10",
        dica: "Pés na largura dos ombros, joelhos alinhados com a ponta dos pés e quadril para trás na descida."
      },
      {
        nome: "Leg Press 45°",
        series: "4 x 12",
        dica: "Não trave os joelhos no topo do movimento e não deixe o quadril sair do encosto na descida."
      },
      {
        nome: "Cadeira Extensora",
        series: "3 x 15",
        dica: "Segure 1 segundo no topo da contração para ativar melhor o quadríceps."
      }
    ]
  },
  core: {
    titulo: "Core",
    exercicios: [
      {
        nome: "Prancha Isométrica",
        series: "3 x 45s - 60s",
        dica: "Alinhe cabeça, tronco e quadris. Contraia abdômen e glúteos para não deixar a lombar cair."
      },
      {
        nome: "Abdominal Supra no Solo",
        series: "3 x 20",
        dica: "Tire apenas as escápulas do chão soltando o ar na subida, sem puxar o pescoço."
      },
      {
        nome: "Abdominal Infra (Elevação de Pernas)",
        series: "3 x 15",
        dica: "Mantenha a lombar pressionada contra o colchonete durante toda a descida das pernas."
      }
    ]
  },
  corrida: {
    titulo: "Corrida (Ar Livre e Esteira)",
    exercicios: [
      {
        nome: "Corrida ao Ar Livre (Leve / Regenerativa)",
        series: "30 a 50 min",
        dica: "Mantenha um ritmo confortável em que você consiga conversar. Foque em passos leves e cadência constante."
      },
      {
        nome: "Corrida ao Ar Livre (Progressiva / Tempo)",
        series: "8 a 12 km",
        dica: "Comece num pace mais leve e aumente o ritmo gradualmente na segunda metade do percurso."
      },
      {
        nome: "Corrida na Esteira (Inclinação 1%)",
        series: "25 a 45 min",
        dica: "Use 1% de inclinação para simular a resistência do vento ao ar livre. Evite segurar nas barras laterais."
      },
      {
        nome: "Tiros na Esteira (Intervalado)",
        series: "8 x 2 min forte / 1 min leve",
        dica: "Ajuste a velocidade nos tiros mantendo a postura ereta e recupere o fôlego caminhando ou trotando leve."
      }
    ]
  },
  caminhada: {
    titulo: "Caminhada (Ar Livre e Esteira)",
    exercicios: [
      {
        nome: "Caminhada ao Ar Livre (Ritmo Moderado)",
        series: "30 a 60 min",
        dica: "Mantenha a passada firme, balançando os braços naturalmente e com o abdômen levemente contraído."
      },
      {
        nome: "Caminhada na Esteira (Inclinada)",
        series: "30 a 40 min",
        dica: "Inclinação entre 5% e 10% em ritmo moderado. Excelente para fortalecer glúteos, pernas e cardio sem impacto."
      }
    ]
  },
  trail: {
    titulo: "Trail Run (Trilhas)",
    exercicios: [
      {
        nome: "Caminhada em Trilha (Hiking)",
        series: "1h a 2h",
        dica: "Use tênis com boa tração e encurte o passo nas subidas. Leve água e atenção total às raízes e pedras."
      },
      {
        nome: "Corrida em Trilha (Subida e Descida)",
        series: "5 a 15 km",
        dica: "Nas subidas muito íngremes, caminhe forte com as mãos nas coxas se precisar; nas descidas, mantenha o corpo levemente à frente e olhos 2–3 metros adiante."
      }
    ]
  }
};

// ==========================================
// 2. EXIBIR OS EXERCÍCIOS COM CARGA (KG)
// ==========================================
function renderizarTreino(grupo) {
  const container = document.getElementById("lista-exercicios");
  const dados = treinoMusculacao[grupo];

  if (!dados || !container) return;

  container.innerHTML = `<h3>${dados.titulo}</h3>`;

  dados.exercicios.forEach((ex, index) => {
    const chaveCarga = `carga_${grupo}_${index}`;
    const cargaSalva = localStorage.getItem(chaveCarga) || "";

    const card = document.createElement("div");
    card.className = "card-exercicio";
    card.innerHTML = `
      <h4>${ex.nome}</h4>
      <p><strong>Séries:</strong> ${ex.series}</p>
      <p class="dica">💡 ${ex.dica}</p>
      
      <div class="controle-carga">
        <label for="${chaveCarga}"><strong>Última carga (kg):</strong></label>
        <input 
          type="number" 
          id="${chaveCarga}" 
          value="${cargaSalva}" 
          placeholder="Ex: 20" 
          step="0.5"
        >
        <button onclick="salvarCarga('${chaveCarga}', '${chaveCarga}_msg')">Salvar</button>
        <span id="${chaveCarga}_msg" class="msg-salvo"></span>
      </div>
    `;
    container.appendChild(card);
  });
}

function salvarCarga(idInput, idMsg) {
  const input = document.getElementById(idInput);
  const msg = document.getElementById(idMsg);

  if (!input) return;

  const valor = input.value.trim();
  localStorage.setItem(idInput, valor);

  if (msg) {
    msg.textContent = valor ? `Salvo: ${valor} kg ✓` : "Limpo!";
    setTimeout(() => {
      msg.textContent = "";
    }, 2000);
  }
}

// ==========================================
// 3. TIMER REGRESSIVO DE DESCANSO
// ==========================================
let intervaloTimer = null;
let tempoRestante = 0;

function formatarTempo(segundos) {
  const min = Math.floor(segundos / 60);
  const seg = segundos % 60;
  return `${String(min).padStart(2, "0")}:${String(seg).padStart(2, "0")}`;
}

function iniciarDescanso(segundos) {
  pararDescanso();

  tempoRestante = segundos;
  const display = document.getElementById("display-timer");
  const status = document.getElementById("status-timer");

  display.textContent = formatarTempo(tempoRestante);
  status.textContent = "Descansando...";

  intervaloTimer = setInterval(() => {
    tempoRestante--;
    display.textContent = formatarTempo(tempoRestante);

    if (tempoRestante <= 0) {
      pararDescanso();
      display.textContent = "00:00";
      status.textContent = "Tempo esgotado! Próxima série.";
      if (navigator.vibrate) navigator.vibrate([300, 100, 300]);
    }
  }, 1000);
}

function pararDescanso() {
  if (intervaloTimer) {
    clearInterval(intervaloTimer);
    intervaloTimer = null;
  }
  const status = document.getElementById("status-timer");
  if (status && tempoRestante > 0) {
    status.textContent = "Timer pausado/resetado";
  }
}

// Carrega "Peito" automaticamente ao abrir a página
document.addEventListener("DOMContentLoaded", () => {
  renderizarTreino("peito");
});

// ==========================================
// 4. NAVEGAÇÃO ENTRE ABAS
// ==========================================
let mapa = null;
let linhaRota = null;
let marcador = null;

function trocarAba(aba) {
  const secMusc = document.getElementById("modulo-musculacao");
  const secGps = document.getElementById("modulo-gps");
  const secDes = document.getElementById("modulo-desempenho");

  const btnMusc = document.getElementById("btn-aba-musculacao");
  const btnGps = document.getElementById("btn-aba-gps");
  const btnDes = document.getElementById("btn-aba-desempenho");

  secMusc.style.display = aba === "musculacao" ? "block" : "none";
  secGps.style.display = aba === "gps" ? "block" : "none";
  secDes.style.display = aba === "desempenho" ? "block" : "none";

  btnMusc.classList.toggle("ativa", aba === "musculacao");
  btnGps.classList.toggle("ativa", aba === "gps");
  btnDes.classList.toggle("ativa", aba === "desempenho");

  if (aba === "gps") {
    if (!mapa) {
      iniciarMapa();
    } else {
      setTimeout(() => mapa.invalidateSize(), 100);
    }
  } else if (aba === "desempenho") {
    atualizarPainelDesempenho();
  }
}

// ==========================================
// 5. MAPA LEAFLET + RASTREAMENTO GPS
// ==========================================
let watchId = null;
let simulacaoId = null;
let cronometroGpsId = null;
let segundosGps = 0;
let distanciaKm = 0;
let ultimoPonto = null;
let pontosRota = [];

function iniciarMapa() {
  const pontoInicial = [-15.8333, -48.0333];
  mapa = L.map("mapa-gps").setView(pontoInicial, 15);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
  }).addTo(mapa);

  linhaRota = L.polyline([], { color: "#2563eb", weight: 5 }).addTo(mapa);
  marcador = L.marker(pontoInicial).addTo(mapa);
}

function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function atualizarMetricasGPS() {
  document.getElementById("gps-tempo").textContent = formatarTempo(segundosGps);
  document.getElementById("gps-distancia").textContent = `${distanciaKm.toFixed(2)} km`;

  if (distanciaKm > 0.01) {
    const paceDecimal = segundosGps / 60 / distanciaKm;
    const paceMin = Math.floor(paceDecimal);
    const paceSeg = Math.round((paceDecimal - paceMin) * 60);
    document.getElementById("gps-pace").textContent =
      `${paceMin}:${String(paceSeg).padStart(2, "0")} /km`;
  } else {
    document.getElementById("gps-pace").textContent = "0:00 /km";
  }
}

function registrarPonto(lat, lon) {
  const novoPonto = [lat, lon];
  if (ultimoPonto) {
    distanciaKm += calcularDistanciaKm(ultimoPonto[0], ultimoPonto[1], lat, lon);
  }
  ultimoPonto = novoPonto;
  pontosRota.push(novoPonto);

  linhaRota.setLatLngs(pontosRota);
  marcador.setLatLng(novoPonto);
  mapa.panTo(novoPonto);
  atualizarMetricasGPS();
}

function iniciarCronometroGPS() {
  clearInterval(cronometroGpsId);
  cronometroGpsId = setInterval(() => {
    segundosGps++;
    atualizarMetricasGPS();
  }, 1000);
}

function resetarDadosGPS() {
  pararGPS();
  segundosGps = 0;
  distanciaKm = 0;
  ultimoPonto = null;
  pontosRota = [];
  if (linhaRota) linhaRota.setLatLngs([]);
  atualizarMetricasGPS();
}

function iniciarGPS() {
  resetarDadosGPS();
  const status = document.getElementById("gps-status");

  if (!navigator.geolocation) {
    status.textContent = "Seu navegador não suporta GPS.";
    return;
  }

  status.textContent = "Buscando sinal de GPS...";
  iniciarCronometroGPS();

  watchId = navigator.geolocation.watchPosition(
    (pos) => {
      status.textContent = "Rastreando via GPS...";
      registrarPonto(pos.coords.latitude, pos.coords.longitude);
    },
    () => {
      status.textContent = "Erro/bloqueio no GPS. Use o botão Simular Treino para testar.";
    },
    { enableHighAccuracy: true }
  );
}

function simularTreino() {
  resetarDadosGPS();
  document.getElementById("gps-status").textContent = "Simulando corrida no mapa...";
  iniciarCronometroGPS();

  let lat = -15.8333;
  let lon = -48.0333;
  registrarPonto(lat, lon);

  simulacaoId = setInterval(() => {
    lat += 0.00025;
    lon += 0.0002;
    registrarPonto(lat, lon);
  }, 1500);
}

function pararGPS() {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }
  if (simulacaoId !== null) {
    clearInterval(simulacaoId);
    simulacaoId = null;
  }
  if (cronometroGpsId !== null) {
    clearInterval(cronometroGpsId);
    cronometroGpsId = null;
  }
  const status = document.getElementById("gps-status");
  if (status && status.textContent !== "") {
    status.textContent = "Treino pausado/finalizado.";
  }
}

// ==========================================
// 6. DESEMPENHO, METAS, ZONAS E HISTÓRICO
// ==========================================
function obterHistoricoGPS() {
  return JSON.parse(localStorage.getItem("historico_gps") || "[]");
}

function salvarTreinoGPS() {
  if (distanciaKm <= 0 && segundosGps <= 0) {
    alert("Inicie ou simule um treino antes de salvar.");
    return;
  }

  const historico = obterHistoricoGPS();
  const paceDecimal = distanciaKm > 0.01 ? segundosGps / 60 / distanciaKm : 0;
  const paceMin = Math.floor(paceDecimal);
  const paceSeg = Math.round((paceDecimal - paceMin) * 60);
  const paceTexto = distanciaKm > 0.01 ? `${paceMin}:${String(paceSeg).padStart(2, "0")} /km` : "-";

  const esforcoRelativo = Math.round((segundosGps / 60) * 1.4);

  historico.unshift({
    data: new Date().toLocaleDateString("pt-BR"),
    distancia: Number(distanciaKm.toFixed(2)),
    tempoSeg: segundosGps,
    tempoTexto: formatarTempo(segundosGps),
    paceDecimal,
    paceTexto,
    esforcoRelativo,
    rota: [...pontosRota]
  });

  localStorage.setItem("historico_gps", JSON.stringify(historico));
  document.getElementById("gps-status").textContent =
    "Treino salvo no Histórico! Veja na aba Desempenho & Metas.";
}

function salvarMetaMensal() {
  const meta = Number(document.getElementById("meta-mensal-km").value) || 100;
  localStorage.setItem("meta_mensal_km", meta);
  atualizarPainelDesempenho();
}

function calcularZonasFC() {
  const fcMax = Number(document.getElementById("input-fc-max").value) || 175;
  localStorage.setItem("fc_max_usuario", fcMax);

  const zonas = [
    { nome: "Z1 - Recuperação", min: 0.50, max: 0.60, cor: "#64748b" },
    { nome: "Z2 - Resistência", min: 0.60, max: 0.70, cor: "#2563eb" },
    { nome: "Z3 - Aeróbico / Tempo", min: 0.70, max: 0.80, cor: "#16a34a" },
    { nome: "Z4 - Limiar Anaeróbico", min: 0.80, max: 0.90, cor: "#ea580c" },
    { nome: "Z5 - Máximo", min: 0.90, max: 1.00, cor: "#dc2626" }
  ];

  const container = document.getElementById("lista-zonas-fc");
  container.innerHTML = zonas
    .map(
      (z) =>
        `<div style="display:flex; justify-content:space-between; padding:4px 0; border-bottom:1px solid #f1f5f9;">
          <span style="color:${z.cor}; font-weight:bold;">${z.nome}</span>
          <strong>${Math.round(fcMax * z.min)} – ${Math.round(fcMax * z.max)} bpm</strong>
        </div>`
    )
    .join("");
}

function calcularRAI() {
  const pace = Number(document.getElementById("rai-pace").value);
  const inc = Number(document.getElementById("rai-inclinacao").value);
  const out = document.getElementById("resultado-rai");

  if (!pace || pace <= 0) {
    out.textContent = "Informe um pace válido (ex: 7.0 para 7:00/km).";
    return;
  }

  const ajuste = inc * 0.22;
  const raiDecimal = Math.max(2.5, pace - ajuste);
  const min = Math.floor(raiDecimal);
  const seg = Math.round((raiDecimal - min) * 60);

  out.textContent = `RAI estimado no plano: ${min}:${String(seg).padStart(2, "0")} /km`;
}

function atualizarPainelDesempenho() {
  const historico = obterHistoricoGPS();
  const metaSalva = Number(localStorage.getItem("meta_mensal_km")) || 100;
  document.getElementById("meta-mensal-km").value = metaSalva;

  const fcSalva = Number(localStorage.getItem("fc_max_usuario")) || 175;
  document.getElementById("input-fc-max").value = fcSalva;
  calcularZonasFC();

  const totalKm = historico.reduce((acc, item) => acc + item.distancia, 0);
  const totalEsforco = historico.reduce((acc, item) => acc + (item.esforcoRelativo || 0), 0);
  const pct = Math.min(100, Math.round((totalKm / metaSalva) * 100));

  document.getElementById("barra-meta").style.width = `${pct}%`;
  document.getElementById("texto-meta").textContent = `${totalKm.toFixed(2)} / ${metaSalva} km (${pct}%)`;

  const maiorDist = historico.length ? Math.max(...historico.map((h) => h.distancia)) : 0;

  document.getElementById("resumo-estatisticas").innerHTML = `
    <strong>Atividades:</strong> ${historico.length} &nbsp;|&nbsp;
    <strong>Total:</strong> ${totalKm.toFixed(2)} km &nbsp;|&nbsp;
    <strong>Esforço Relativo:</strong> ${totalEsforco} pts<br>
    <strong>Melhor Distância (RP):</strong> ${maiorDist.toFixed(2)} km
  `;

  const lista = document.getElementById("lista-historico-gps");
  if (!historico.length) {
    lista.innerHTML = `<p style="color:#64748b; font-size:0.9rem;">Nenhum treino salvo ainda. Simule ou grave um treino na aba Corrida / Ciclismo.</p>`;
    return;
  }

  lista.innerHTML = historico
    .map(
      (h) => `
      <div style="border-top:1px solid #e2e8f0; padding:8px 0; font-size:0.9rem;">
        <strong>${h.data}</strong> — ${h.distancia.toFixed(2)} km em ${h.tempoTexto} (${h.paceTexto}) • Esforço: ${h.esforcoRelativo}
      </div>`
    )
    .join("");
}

// ==========================================
// 7. HEATMAP PESSOAL (ROTAS SOBREPOSTAS)
// ==========================================
let camadaHeatmap = null;

function mostrarHeatmap() {
  if (!mapa) iniciarMapa();

  const historico = obterHistoricoGPS();
  const rotasSalvas = historico.filter((h) => h.rota && h.rota.length > 1);

  if (!rotasSalvas.length) {
    document.getElementById("gps-status").textContent =
      "Nenhuma rota salva ainda. Simule um treino e clique em Salvar no Histórico.";
    return;
  }

  if (camadaHeatmap) {
    mapa.removeLayer(camadaHeatmap);
  }

  const linhas = rotasSalvas.map((h) =>
    L.polyline(h.rota, {
      color: "#ea580c",
      weight: 6,
      opacity: 0.45
    })
  );

  camadaHeatmap = L.featureGroup(linhas).addTo(mapa);
  mapa.fitBounds(camadaHeatmap.getBounds(), { padding: [20, 20] });

  document.getElementById("gps-status").textContent =
    `Heatmap exibindo ${rotasSalvas.length} rota(s) salva(s).`;
}