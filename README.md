# Archivs Barbearia

React + Vite + Framer Motion + GSAP (ScrollTrigger) + Lenis.

## Usar
    npm install
    npm run dev       # desenvolvimento; o terminal mostra um link "Network" para abrir no telemóvel (mesma rede Wi-Fi)
    npm run build     # gera a pasta dist/ (é esta que se publica)
    npm run preview   # ver o build

A pasta dist/ tem de ser servida por um servidor (qualquer alojamento serve).
Abrir dist/index.html com duplo clique não funciona nos browsers.

## Editar conteúdo
Tudo em src/data.js: link do AppBarber, morada, telefone (fictício), horário,
serviços e preços (só o corte a 15€ está confirmado), equipa e avaliações (exemplos).
Imagens em public/img/. Pré-visualização do link: trocar VITE_SITE_URL no ficheiro .env pelo domínio real e correr npm run build; imagem em public/og-image.jpg. Rodapé com "Desenvolvido por WebSkale" em src/components/Sections.jsx.
