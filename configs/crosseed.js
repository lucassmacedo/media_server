module.exports = {

  // 🔗 APENAS SEUS 2 TRACKERS VIA PROWLARR
  torznab: [
    "http://prowlarr:9696/1/api?apikey=xx",
    "http://prowlarr:9696/3/api?apikey=xx"
  ],

  // 🎯 QBITTORRENT
  torrentClients: [
    "qbittorrent:http://user:pass@qbittorrent:8080"
  ],

  // 🧠 BASE DO MATCHING
  useClientTorrents: true,

  delay: 60,

  // 📁 SUA ESTRUTURA
dataDirs: ["/data/medias/Downloads/torrents"],
  // 🔗 LINKING (ESSENCIAL)
linkDirs: [
  "/data/medias/cross-seed/links"
],
  linkType: "hardlink",

  flatLinking: false,

  linkCategory: "cross-seed",

  // 🔥 MATCHING FORTE (ESSENCIAL)
  matchMode: "partial",

  skipRecheck: true,

  autoResumeMaxDownload: 0,

  ignoreNonRelevantFilesToResume: true,

  fuzzySizeThreshold: 0.02,

  // 📺 CONTEÚDO
  includeSingleEpisodes: true,

  includeNonVideos: false,

  seasonFromEpisodes: 0.8,

  // ⏱️ CONTROLE DE BUSCA (ANTI BAN)
  excludeOlder: "2 weeks",
  excludeRecentSearch: "3 days",

  rssCadence: "30 minutes",
  searchCadence: "1 day",

  searchLimit: 100,

  searchTimeout: "2 minutes",
  snatchTimeout: "30 seconds",

  // 🚀 AÇÃO
  action: "inject",

  duplicateCategories: false,

  // 🔒 SEGURANÇA
  blockList: []
};
