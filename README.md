# 🎮 Retro Arcade - Emulador Multi-Consoles (HTML5 / EmulatorJS)

Uma aplicação web moderna, responsiva e pronta para uso offline/nuvem, desenvolvida em HTML5, CSS3 e JavaScript. O projeto utiliza o motor **EmulatorJS (WebAssembly / RetroArch)** para executar arquivos de jogos de múltiplos consoles clássicos diretamente no navegador.

Projetado especialmente para funcionar em **Smart TVs** (Samsung Tizen, LG webOS, Android TV), **computadores** e **dispositivos móveis**, com suporte a navegação por controle remoto, gamepads USB/Bluetooth e teclado.

---

## 🕹️ Consoles e Formatos Suportados

- **Nintendo 8-bit (NES)**: `.nes`
- **Super Nintendo (SNES)**: `.smc`, `.sfc`
- **Game Boy / Game Boy Color**: `.gb`, `.gbc`
- **Game Boy Advance (GBA)**: `.gba`
- **Nintendo 64 (N64) (testado apenas em navegaor de PC)**: `.n64`, `.z64`
- **SEGA Mega Drive / Genesis (testado apenas em navegaor de PC)**: `.md`, `.gen`, `.smd`
- **PlayStation Portable (PSP) (testado apenas em navegaor de PC)**: `.iso`, `.cso`, `.pbp` 
- **Pacotes compactados**: `.zip`

---

## 🌟 Principais Recursos

- **Navegação Adaptada para Smart TVs**: Menu acessível com foco otimizado para controle remoto da TV (setas / D-Pad) e botões estilizados.
- **Carregamento Flexível de Jogos**:
  - **Arquivo Local**: Carregamento instantâneo de um jogo individual.
  - **Pasta Local**: Varredura de uma pasta inteira no computador com detecção automática dos jogos e consoles.
  - **Link / URL Direta**: Execução a partir de um link direto da web (ex: Dropbox com `dl=1`, CDN ou servidor próprio).
  - **Servidor HTTP Local (Modo TV)**: Varredura remota de pastas via servidor HTTP local com suporte a CORS.
- **Detecção Automática de Console**: Identifica o sistema correto (NES, SNES, Mega Drive, GBA, N64, PSP, etc.) com base na extensão do arquivo.
- **Suporte a Controles (Gamepads)**: Reconhecimento automático de controles USB e Bluetooth via Gamepad API, com menu de remapeamento manual.
- **Interface Estilo Streaming**: Design escuro e responsivo no estilo arcade/streaming.
- **Botão de Retorno Fácil**: Permite alternar de jogo ou voltar ao menu sem dar refresh manual.

---

## 📁 Estrutura do Repositório

```text
meu-repositorio/
├── index.html        # Código fonte da interface principal
├── README.md         # Documentação e guia do projeto
└── data/             # Arquivos e núcleos do EmulatorJS
    ├── loader.js
    ├── emulator.min.js
    ├── style.css
    ├── cores/        # Núcleos de emulação (fceumm, snes9x, picodrive, mgba, ppsspp, etc.)
    └── localization/ # Idiomas da interface do emulador
```

> **Dica de Otimização (Tamanho do Repositório):**
> A pasta `data/cores/` completa do EmulatorJS pode passar de 300 MB por conter núcleos pesados (PS1, PSP, N64). Se você pretende rodar apenas alguns consoles (como NES, SNES, Mega Drive e GBA), pode apagar os núcleos dos consoles que não utilizar dentro da pasta `cores/` para reduzir o repositório para cerca de 15 a 30 MB.

---

## 🚀 Como Executar

### 1. Executando Localmente (PC / Notebook)
Devido a restrições de segurança dos navegadores para scripts WebAssembly (`.wasm`), o projeto deve ser executado através de um servidor HTTP local.

- **Via VS Code**: Instale a extensão **Live Server** e clique em *Go Live*.
- **Via Python**: Abra o terminal na pasta do projeto e execute `python -m http.server 8000`.

---

### 2. Publicando no GitHub Pages (Para Smart TV e Acesso Remoto)

1. Faça o commit e push dos arquivos `index.html`, `README.md` e da pasta `data/` para o seu repositório no GitHub.
2. No GitHub, acesse **Settings** > **Pages**.
3. Em **Build and deployment > Branch**, selecione `main` (ou `master`) e `/ (root)`.
4. Clique em **Save**.
5. Em poucos minutos, sua página estará online no link fornecido pelo GitHub Pages.

---

## 📡 Servidor Local de Jogos com Suporte a CORS (para Smart TVs)

Se você hospedar o site no GitHub Pages e quiser que a sua Smart TV acesse os jogos armazenados no seu computador via Wi-Fi doméstica, crie um arquivo `server.py` na pasta onde guarda seus jogos no PC:

```python
from http.server import HTTPServer, SimpleHTTPRequestHandler

class CORSRequestHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

print("Servidor de jogos rodando na porta 8000 com CORS ativado...")
HTTPServer(('0.0.0.0', 8000), CORSRequestHandler).serve_forever()
```

1. Execute no terminal: `python server.py`.
2. Na Smart TV, abra a página do GitHub Pages, digite o IP local do seu computador no campo de URL (exemplo: IP local na porta 8000) e clique em **Carregar da URL / Conectar Servidor**.

---

## ⚡ Notas sobre Desempenho e Smart TVs

- **Consoles 8-bit e 16-bit (NES, SNES, Mega Drive, Game Boy)**: Rodam perfeitamente em praticamente qualquer Smart TV, computador ou celular.
- **Consoles 3D / Mais Pesados (N64, PSP)**: Exigem dispositivos com melhor capacidade de processamento e mais memória RAM. Em Smart TVs com navegadores restritos, arquivos grandes de PSP podem causar travamentos ou estouro de memória (ainda não foi testado).

---

## ⚠️ Observação Legal

Este projeto é exclusivamente uma ferramenta de emulação de código aberto para fins educacionais e de preservação digital. Nenhum jogo ou material protegido por direitos autorais é hospedado ou distribuído neste repositório.
