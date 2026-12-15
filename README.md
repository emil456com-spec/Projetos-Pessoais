# Kawan Fotografias

Estrutura inicial de um portfólio fotográfico em HTML, CSS e JavaScript puro, com identidade roxo e amarelo inspirada nas cores dos Lakers e referências visuais de arte urbana.

## Estrutura

- `index.html` — página pública do portfólio.
- `css/style.css` — identidade visual e responsividade.
- `js/main.js` — menu mobile, filtros, lightbox e formulário via WhatsApp.
- `admin/login.html` — tela inicial de acesso administrativo (protótipo).
- `admin/dashboard.html` — painel demonstrativo para catálogo local.
- `css/admin.css` e `js/admin.js` — estilos e interações do protótipo administrativo.

## Como executar

Abra `index.html` no navegador. Para uma experiência melhor, use a extensão Live Server do VS Code e clique em **Go Live**.

## Antes de publicar

1. Trocar o número `5500000000000` pelo WhatsApp real (DDI + DDD + número).
2. Substituir as imagens demonstrativas por fotografias autorizadas do Kawan.
3. Atualizar biografia, cidade, serviços e categorias.
4. Configurar domínio e hospedagem HTTPS.
5. Implementar backend para upload real, persistência de álbuns, autenticação segura, autorização e proteção contra spam.
6. Integrar serviço de imagens (Cloudinary ou equivalente) e hospedagem externa para vídeos.

## Limitações intencionais desta primeira versão

O painel é somente uma demonstração front-end. `localStorage` não é banco de dados, não sincroniza entre dispositivos e não protege dados. A tela de login não autentica ninguém. Não publique este painel como sistema administrativo real antes de implementar autenticação e autorização no servidor.


## Personalizações pendentes antes de publicar

- Substituir as imagens demonstrativas por fotografias reais do Kawan.
- Confirmar o número de WhatsApp configurado em `index.html` e `js/main.js` (atualmente está como número de exemplo).
- Trocar os vídeos demonstrativos por links reais do YouTube/Vimeo.
- Confirmar idade, equipamentos, serviços e depoimentos; os depoimentos atuais estão identificados como exemplos.
- O painel administrativo continua sendo apenas um protótipo local; não oferece autenticação segura nem publicação real de conteúdo.


## Banner — direção câmera em destaque

O banner foi atualizado para uma composição fotográfica: texto KAWAN em amarelo com sombra roxa à esquerda e imagem de câmera em destaque à direita, com tratamento escuro/arroxeado. A imagem de fundo é carregada de uma URL externa do Unsplash; para produção, recomenda-se substituir por uma foto licenciada/autorais da câmera do fotógrafo.
