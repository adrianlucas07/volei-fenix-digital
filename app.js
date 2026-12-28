const agenda = [
  {date:"AGENDA EM BREVE",title:"Próximos treinos e jogos",detail:"A programação oficial será publicada aqui."},
  {date:"ACOMPANHE",title:"Calendário Fênix",detail:"Consulte esta área para acompanhar atualizações."},
  {date:"FIQUE ATENTO",title:"Eventos e competições",detail:"Datas, locais e informações dos próximos eventos."}
];
const roster = [
  {number:"—",name:"Elenco em atualização",position:"Perfis serão publicados com autorização."},
  {number:"—",name:"Categorias Fênix",position:"Informações em breve."},
  {number:"—",name:"Nossa equipe",position:"Conheça quem representa o projeto."},
  {number:"—",name:"Faça parte",position:"Inscrições abertas em breve."}
];
const news = [
  {label:"PROJETO",title:"Bem-vindo ao Vôlei Fênix Digital",detail:"Nosso novo espaço para acompanhar o projeto, a escolinha e as atividades."},
  {label:"COMUNIDADE",title:"Uma equipe que cresce junto",detail:"Esporte, desenvolvimento, respeito e espírito de equipe."},
  {label:"NOVIDADES",title:"Acompanhe nossas atualizações",detail:"Em breve, notícias, resultados e registros das competições."}
];
const renderCards = (id, items, template) => {
  document.getElementById(id).innerHTML = items.map(template).join("");
};
renderCards("agendaList",agenda,x=>`<article class="event-card"><div class="event-date">${x.date}</div><h3>${x.title}</h3><p>${x.detail}</p></article>`);
renderCards("rosterList",roster,x=>`<article class="roster-card"><div class="player-number">${x.number}</div><strong>${x.name}</strong><span>${x.position}</span></article>`);
renderCards("newsList",news,x=>`<article class="news-card"><div class="news-label">${x.label}</div><h3>${x.title}</h3><p>${x.detail}</p></article>`);
document.getElementById("year").textContent = new Date().getFullYear();

// Configure o telefone oficial do projeto antes de divulgar o formulário.
const WHATSAPP_NUMBER = ""; // Exemplo: 5571999999999 (somente números, com DDI e DDD)
document.getElementById("signupForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const phone = WHATSAPP_NUMBER.replace(/\D/g,"");
  if (!phone) {
    document.getElementById("formFeedback").textContent = "Protótipo: configure o WhatsApp oficial no arquivo app.js antes de receber inscrições.";
    return;
  }
  const message = [
    "Olá! Tenho interesse na escolinha do Vôlei Fênix.",
    `Atleta: ${form.get("athlete")}`,
    `Idade: ${form.get("age")}`,
    `Responsável: ${form.get("guardian") || "Não informado"}`,
    `Contato: ${form.get("phone")}`,
    `Mensagem: ${form.get("message") || "—"}`
  ].join("\n");
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
let installPrompt;
const installButton = document.getElementById("installButton");
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault(); installPrompt = event; installButton.hidden = false;
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt(); await installPrompt.userChoice; installPrompt = null; installButton.hidden = true;
});
if ("serviceWorker" in navigator) window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
