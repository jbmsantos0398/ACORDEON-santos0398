{
  const $ = (id) => document.getElementById(id);
  const el = (tag, props = {}, ...filhos) => {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...filhos);
    return n;
  };
  const semAcento = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

  /* ---------- entrada 18+ (lembrada até fechar a aba) ---------- */
  const lembrar = { ler() { try { return sessionStorage.getItem("maior18"); } catch { return null; } },
                    salvar() { try { sessionStorage.setItem("maior18", "sim"); } catch { /* modo privado */ } } };
  const abrirSite = () => { $("site").hidden = false; irParaHash(); };
  const entrada = $("entrada");
  entrada.addEventListener("cancel", (e) => e.preventDefault());
  /* o navegador pode fechar no segundo Esc mesmo assim: reabre */
  entrada.addEventListener("close", () => { if ($("site").hidden) entrada.showModal(); });
  $("entrar").addEventListener("click", () => { lembrar.salvar(); abrirSite(); entrada.close(); });

  /* ---------- links ---------- */
  const link = (item) => {
    const externo = /^https?:/.test(item.url);
    const alvo = externo ? { target: "_blank", rel: "noopener noreferrer" } : {};
    const a = el("a", { href: encodeURI(decodeURI(item.url)), ...alvo });
    if (item.capa) {
      const img = el("img", { src: item.capa, alt: "", loading: "lazy" });
      img.addEventListener("error", () => img.remove());
      a.append(img);
    }
    a.append(el("b", { textContent: item.nome }));
    if (item.desc) a.append(el("span", { textContent: item.desc }));
    const li = el("li", {}, a);
    if (item.baixar) li.append(el("a", { className: "baixar", href: encodeURI(decodeURI(item.baixar)), textContent: "Baixar", ariaLabel: "Baixar " + item.nome, ...(externo ? alvo : { download: "" }) }));
    return li;
  };
  const lista = (itens) => el("ul", {}, ...itens.map(link));

  /* ---------- categorias ---------- */
  for (const c of CATEGORIAS) {
    const total = c.secoes.reduce((n, s) => n + s.itens.length, 0);
    const dobra = el("div", { className: "dobra" });
    for (const s of c.secoes) {
      dobra.append(el("h3", { textContent: s.nome + (s.adulto ? " (18+)" : "") }));
      dobra.append(s.itens.length ? lista(s.itens) : el("p", { className: "vazio", textContent: "Nada aqui ainda." }));
    }
    const resumo = el("summary", {}, c.nome, el("small", { textContent: total ? total + (total === 1 ? " link" : " links") : "vazia" }));
    $("fole").append(el("details", { id: c.id }, resumo, dobra));
  }
  $("fole").querySelector("details").open = true;

  function irParaHash() {
    const alvo = location.hash.length > 1 && $(decodeURIComponent(location.hash.slice(1)));
    if (!alvo) return;
    if (alvo.tagName === "DETAILS") alvo.open = true;
    alvo.scrollIntoView();
  }
  addEventListener("hashchange", irParaHash);

  /* ---------- busca ---------- */
  const todos = CATEGORIAS.flatMap((c) => c.secoes.flatMap((s) => s.itens.map((item) => (
    { item, texto: semAcento([item.nome, item.desc || "", s.nome, c.nome].join(" ")) }))));
  $("busca").addEventListener("input", () => {
    const termos = semAcento($("busca").value).split(/\s+/).filter(Boolean);
    const achados = todos.filter((t) => termos.every((x) => t.texto.includes(x)));
    $("fole").hidden = termos.length > 0;
    $("busca-lista").replaceChildren(...(termos.length && achados.length ? [lista(achados.map((t) => t.item))] : []));
    $("resultado").textContent = !termos.length ? "" : !achados.length ? "Nada encontrado. Tente outra palavra."
      : achados.length + (achados.length === 1 ? " resultado" : " resultados");
  });

  /* ---------- relógio ---------- */
  const tique = () => {
    const d = new Date();
    $("hora").textContent = d.toLocaleTimeString("pt-BR");
    const dia = d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    if ($("data").textContent !== dia) $("data").textContent = dia;
  };
  tique();
  setInterval(tique, 1000);

  /* ---------- desenho da sanfona ---------- */
  const N = 14, x0 = 172, x1 = 492;
  const p = (i) => { /* o fole abre em arco */
    const t = i / N, x = x0 + (x1 - x0) * t, arco = Math.sin(Math.PI * t) * 34, dente = i % 2 ? 9 : 0;
    return { x, a: 58 - arco + dente + 12, b: 318 - arco * 0.35 - dente };
  };
  let fole = "";
  for (let i = 0; i < N; i++) {
    const a = p(i), b = p(i + 1);
    fole += `<path d="M${a.x} ${a.a}L${b.x} ${b.a}V${b.b}L${a.x} ${a.b}z" fill="${i % 2 ? "#0e1a94" : "#1626c9"}"/>`;
    if (i % 2 === 0 && i) fole += `<path d="M${a.x} ${a.a}V${a.b}" stroke="#fff" stroke-width="5"/>`;
  }
  let teclas = "";
  for (let i = 0; i < 13; i++) teclas += `<rect x="562" y="${50 + i * 21}" width="66" height="20" rx="3" fill="#fff" stroke="#14110f" stroke-width="2"/>`;
  for (const i of [1, 2, 4, 5, 6, 8, 9, 11, 12]) teclas += `<rect x="562" y="${43 + i * 21}" width="40" height="13" rx="2" fill="#14110f"/>`;
  let baixos = "";
  for (let l = 0; l < 9; l++) for (let c = 0; c < 3; c++) baixos += `<circle cx="${52 + c * 24}" cy="${88 + l * 25 + c * 6}" r="7.5" fill="#fff"/><circle cx="${52 + c * 24}" cy="${90 + l * 25 + c * 6}" r="5" fill="#e3ddd2"/>`;
  let grade = "";
  for (let i = 0; i < 7; i++) grade += `<rect x="512" y="${84 + i * 32}" width="34" height="14" rx="7" fill="#14110f"/>`;
  $("sanfona").innerHTML = `<path d="M40 352H620L560 372H90z" fill="#e0ae00"/>${fole}
    <rect x="18" y="44" width="158" height="300" rx="26" fill="#d4111b"/><path d="M150 44h0a26 26 0 0 1 26 26v248a26 26 0 0 1-26 26z" fill="#9c0a12"/>
    <rect x="30" y="66" width="92" height="252" rx="16" fill="#9c0a12"/>${baixos}
    <path d="M488 44h62a22 22 0 0 1 22 22v256a22 22 0 0 1-22 22h-62z" fill="#d4111b"/><path d="M488 44h14v300h-14z" fill="#f0444c"/>${grade}${teclas}`;

  if (lembrar.ler()) abrirSite(); else entrada.showModal();
}
