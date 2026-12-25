/* ============================================================
   CONTEÚDO DO SITE: este é o único arquivo que você precisa editar.

   Para adicionar um link, copie uma linha { ... }, cole dentro dos
   colchetes de "itens" da seção certa e troque os textos:

     { nome: "Nome", desc: "Descrição curta", url: "https://..." },

   Campos opcionais de cada item:
     capa:   "https://..."  imagem que aparece no lugar da linha simples
     baixar: "https://..."  acrescenta o botão "Baixar"

   Seção com "itens" vazio aparece como "Nada aqui ainda".
   Não esqueça a vírgula no fim de cada linha.
   ============================================================ */
const CATEGORIAS = [
  {
    id: "videos",
    nome: "Vídeos",
    secoes: [
      {
        nome: "Vídeos clips",
        itens: [
          { nome: "Roberto Carlos", desc: "Mix no YouTube", url: "https://www.youtube.com/watch?v=pOyp4nyRMl8&list=RDpOyp4nyRMl8&start_radio=1", capa: "https://i.ytimg.com/vi/pOyp4nyRMl8/hqdefault.jpg" },
        ],
      },
      {
        nome: "Playlists",
        itens: [
          { nome: "Raul Seixas", desc: "Playlist no YouTube", url: "https://youtube.com/playlist?list=PLSvaW_z8zK01qae3QbqjLWBOB55yUtC6P", capa: "https://i.ytimg.com/vi/rq0WZky8GNQ/hqdefault.jpg" },
        ],
      },
    ],
  },
  {
    id: "canais",
    nome: "Canais",
    secoes: [
      {
        nome: "Canais do YouTube",
        itens: [
          { nome: "Ribeirinha da Amazônia Fabiola Alves Pedrosa", desc: "Vídeos aleatórios", url: "https://www.youtube.com/@asribeirinhasdaamazonia" },
          { nome: "PAKITA BR 153", desc: "Vídeos aleatórios", url: "https://www.youtube.com/@pakitabr153" },
          { nome: "Mônica Chaves", desc: "Vídeos aleatórios", url: "https://www.youtube.com/c/MônicaChaves" },
          { nome: "Reginaldo Rossi", desc: "Músicas", url: "https://www.youtube.com/channel/UCziyYb5hzGhlDBI1apkc1FA" },
          { nome: "Maria Ribeirinha do Pará 🇧🇷", desc: "Vídeos aleatórios", url: "https://www.youtube.com/@mariaribeirinhadopara" },
          { nome: "Vitória a menina do Sertão", desc: "Vídeos aleatórios", url: "https://www.youtube.com/@sinenaroca6593" },
          { nome: "Booh! CANAL DE FILMES", desc: "Canal de filmes", url: "https://www.youtube.com/@booh" },
          { nome: "Tatiana Souza", desc: "Vídeos aleatórios", url: "https://www.youtube.com/@eitatianasouza" },
          { nome: "Saida ZC", desc: "Vídeos aleatórios", url: "https://www.youtube.com/@SaidaZC" },
          { nome: "As câmera escondida", desc: "Documentários", url: "https://www.youtube.com/@ascameraescondida5930" },
          { nome: "Rayssa Teixeira melo", desc: "Vídeos aleatórios", url: "https://www.youtube.com/@rayssateixeiramelo9223" },
          { nome: "Raul Seixas", desc: "Músicas", url: "https://www.youtube.com/@RaulSeixasoficial" },
          { nome: "Andréa Oliveira", desc: "Vídeos aleatórios", url: "https://www.youtube.com/@andreaoliveiracapixaba" },
          { nome: "INCRÍVEL", desc: "Documentários", url: "https://www.youtube.com/@INCRIVEL_PT" },
          { nome: "NetMovies", desc: "Canal de filmes", url: "https://www.youtube.com/@netmovies" },
          { nome: "Desbravando o Sertão", desc: "Vídeos aleatórios", url: "https://www.youtube.com/@desbravandoosertao" },
          { nome: "Fatos Desconhecidos", desc: "Documentários", url: "https://www.youtube.com/user/fatosdesconhecidos" },
          { nome: "FILMESSANTOS", desc: "Um de meus canais", url: "https://www.youtube.com/@FILMESSANTOS" },
          { nome: "Canal Eba!", desc: "Canal de filmes", url: "https://www.youtube.com/@CanalEba" },
          { nome: "V Portugues - Filmes Completos Em Portugues", desc: "Canal de filmes", url: "https://www.youtube.com/@Vportuguese" },
          { nome: "Stefany Souza", desc: "Vídeos aleatórios", url: "https://www.youtube.com/@stefany_t7" },
          { nome: "Você Sabia?", desc: "Documentários", url: "https://www.youtube.com/@vcsabiavideos" },
          { nome: "Sertão Três Riachos", desc: "Vídeos aleatórios", url: "https://www.youtube.com/c/Sertãotrêsriachos" },
          { nome: "Mistérios do Mundo", desc: "Documentários", url: "https://www.youtube.com/@MisteriosDoMundoMDM" },
          { nome: "Genial Curiosidades", desc: "Documentários", url: "https://www.youtube.com/@GenialCuriosidades" },
          { nome: "Guilherme Arantes", desc: "Músicas", url: "https://www.youtube.com/@GuilhermeArantesOficial" },
          { nome: "w3schools.com", desc: "Aulas", url: "https://www.youtube.com/@w3schools" },
        ],
      },
    ],
  },
  {
    id: "sites",
    nome: "Sites",
    secoes: [
      {
        nome: "Sites que mais uso no dia a dia",
        itens: [
          { nome: "CodePen", desc: "Editor HTML", url: "https://codepen.io/pen/" },
          { nome: "Internet Archive", desc: "Hospedagem", url: "https://archive.org/" },
          { nome: "MEGA", desc: "Hospedagem", url: "https://mega.io/pt-br/" },
          { nome: "MediaFire", desc: "Hospedagem", url: "https://www.mediafire.com/" },
          { nome: "OK.ru", desc: "Hospedagem", url: "https://ok.ru/" },
        ],
      },
      {
        nome: "Sites pornô",
        adulto: true,
        itens: [
          { nome: "Lista de sites testados I", desc: "Minha lista", url: "https://jbmsantos12164.github.io/PEGAR-LINK/index_arquivos/SITES/FONTE%20PORNO%20TESTADO.html" },
          { nome: "Lista de sites testados II", desc: "Minha lista", url: "https://jbmsantos0398.github.io/SUPER-LINKS/index_arquivos/SITES%20PORN%C3%94%20BOM%20TESTADO.html" },
          { nome: "XVideos", desc: "Vídeos", url: "https://www.xvideos.com/" },
          { nome: "Samba Porno", desc: "Vídeos", url: "https://www.sambaporno.com/" },
          { nome: "xHamster", desc: "Vídeos", url: "https://br.xhamster.com/" },
          { nome: "Stripchat", desc: "Bate-papo on-line", url: "https://pt.stripchat.com/trans" },
        ],
      },
    ],
  },
  {
    id: "documentos",
    nome: "Documentos",
    secoes: [
      { nome: "PDF", itens: [] },
      { nome: "HTML", itens: [] },
      {
        nome: "TXT",
        itens: [
          { nome: "Âncora exemplo", desc: "Arquivo no Google Drive", url: "https://drive.google.com/file/d/1cZv-9ttVT28a_k7aiIOX7g7IXnMbHVet/view?usp=sharing", baixar: "https://drive.google.com/uc?export=download&id=1cZv-9ttVT28a_k7aiIOX7g7IXnMbHVet" },
        ],
      },
    ],
  },
  {
    id: "outros",
    nome: "Outros",
    secoes: [
      {
        nome: "Downloads",
        itens: [
          { nome: "Menu lateral recolhível em cima", desc: "Modelo HTML", url: "index_arquivos/OUTROS/1 - Copia_arquivos/DOWNLOADS/DOWNLOADS/MENU LATERAL RECOLIVEL EMCIMA.html", baixar: "index_arquivos/OUTROS/1 - Copia_arquivos/DOWNLOADS/DOWNLOADS/MENU LATERAL RECOLIVEL EMCIMA.zip" },
        ],
      },
      {
        nome: "Google Drive (só abre na conta do dono)",
        itens: [
          { nome: "Filmessantoshtml", desc: "HTML", url: "https://drive.google.com/drive/u/4/my-drive" },
          { nome: "Filmessantosxdrives", desc: "Xdrives", url: "https://drive.google.com/drive/u/5/folders/1bhuBh7YnfVyVT41XmfFtvbw4Ez22x33s" },
          { nome: "Filmessantosvideos", desc: "FilmessantosALBUM, vídeos", url: "https://drive.google.com/drive/u/6/my-drive" },
        ],
      },
      { nome: "Redes sociais", itens: [] },
    ],
  },
  {
    id: "audios",
    nome: "Áudios",
    secoes: [
      { nome: "Rádios", itens: [] },
      { nome: "Coletâneas", itens: [] },
      { nome: "MP3", itens: [] },
    ],
  },
  { id: "imagens", nome: "Imagens", secoes: [{ nome: "Imagens", itens: [] }] },
  { id: "links", nome: "Links", secoes: [{ nome: "Links", itens: [] }] },
];
