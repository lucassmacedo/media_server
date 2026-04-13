# 🚀 Media Stack — Docker (Seedbox + Streaming + Automação)

Stack completa de automação de mídia usando Docker, com foco em:

- 📥 Downloads automatizados
- 🔎 Indexação inteligente (trackers privados)
- 🎬 Organização de mídia
- 📺 Streaming (Plex / Jellyfin)
- 🌍 Legendas automáticas
- ⚡ Cross-seeding entre trackers
- 🤖 Automação avançada

---

# 🧠 Arquitetura

Autobrr → Prowlarr → qBittorrent → Radarr/Sonarr → Plex/Jellyfin  
                          ↓  
                    cross-seed  
                          ↓  
                        Qui (UI)

---

# 📦 Serviços

## 🔽 Download & Indexação

### 🧲 qBittorrent
Cliente de torrent principal.

- Download e seed
- Integra com Radarr, Sonarr e cross-seed
- Porta: `8080`

---

### 🔎 Prowlarr
Gerenciador de indexadores.

- Centraliza trackers (ex: BJShare, Amigos)
- Integra com toda a stack
- Porta: `9696`

---

### 🛡️ FlareSolverr
Bypass de Cloudflare.

- Necessário para trackers protegidos
- Porta: `8191`

---

## 🎬 Organização

### 🎥 Radarr
Gerenciamento de filmes.

- Importa automaticamente
- Usa hardlink (mesmo dataset)
- Porta: `7878`

---

### 📺 Sonarr
Gerenciamento de séries.

- Automação completa
- Porta: `8989`

---

### 🌍 Bazarr
Legendas automáticas.

- Integra com Radarr/Sonarr
- Porta: `6767`

---

## 📡 Streaming

### 🍿 Plex
Servidor de mídia principal.

- Transcoding por hardware
- Interface moderna

---

### 🎞️ Jellyfin
Alternativa open-source ao Plex.

- Sem dependência externa
- Porta: `8096`

---

## 🤖 Automação

### ⚡ Autobrr
Captura releases em tempo real.

- Integra via IRC
- Ideal para "race"

---

### 🔁 cross-seed
Motor de cross-seeding.

- Replica torrents entre trackers
- Funciona em background (sem UI)
- Usa hardlink ou symlink

---

### 🧠 Qui
Interface visual para torrents.

- Visualização e controle
- Complementa o cross-seed

---

### 📱 Seerr
Gerenciamento de solicitações.

- Usuários pedem filmes/séries
- Integra com Radarr/Sonarr

---

# 📁 Estrutura

/mnt/Macedo  
 ├── medias/  
 │    ├── Downloads/torrents  
 │    ├── Videos/TV  
 │    └── Movies  
 ├── cross-seed/  
 └── configs/  

---

# ⚠️ Observação (TrueNAS / ZFS)

Este setup usa datasets separados:

/mnt/Macedo/medias      → dataset A  
/mnt/Macedo/cross-seed  → dataset B  

## Consequências:

- ❌ Hardlink entre datasets NÃO funciona
- ✔ Hardlink dentro de `medias` funciona
- ✔ cross-seed usa symlink ou estrutura ajustada

---

# 🔄 Fluxo

## 1. Download

Prowlarr → qBittorrent

---

## 2. Organização

qBittorrent → Radarr/Sonarr → Biblioteca

- Hardlink ativo (sem duplicar espaço)

---

## 3. Cross-seed

cross-seed → busca matches → injeta torrents

---

## 4. Interface

Qui → visualização  
qBittorrent → execução real  

---

## 5. Streaming

Plex / Jellyfin → consome mídia

---

# ⚙️ Características

- ✔ 100% Docker
- ✔ Compatível com TrueNAS / ZFS
- ✔ Suporte a trackers privados
- ✔ Cross-seed automático
- ✔ Hardlink otimizado
- ✔ Escalável

---

# 🚀 Como subir

docker compose up -d

---

# 🔍 Logs

docker logs -f cross-seed  
docker logs -f qbittorrent  

---

# 🎯 Objetivo

- Maximizar ratio em trackers privados
- Automatizar fluxo completo
- Evitar duplicação de arquivos
- Integrar download + organização + streaming

---

# 🧠 Insights

- Radarr/Sonarr usam hardlink (mesmo dataset)
- cross-seed depende de filesystem
- Docker não altera comportamento do ZFS

---

# 📌 Roadmap

- [ ] Integração avançada com Autobrr
- [ ] Dashboard (Grafana)
- [ ] Métricas e alertas
- [ ] Melhorias no matching

---

# 👨‍💻 Autor

Projeto focado em automação e performance em ambiente TrueNAS + Docker.
# media_server
