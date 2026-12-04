# Bibliotecas de terceiros (alojadas no tema, sem CDN)

| Biblioteca | Versão | Ficheiros | Licença | Origem |
|---|---|---|---|---|
| GSAP | 3.15.1 | `gsap/gsap.min.js` | Standard "no charge" license (https://gsap.com/standard-license) | pacote npm `gsap` |
| GSAP ScrollTrigger | 3.15.1 | `gsap/ScrollTrigger.min.js` | idem | pacote npm `gsap` |
| GSAP SplitText | 3.15.1 | `gsap/SplitText.min.js` | idem | `gsap@3.15.1/dist/SplitText.min.js` (jsDelivr) |
| Lenis | 1.3.30 | `lenis/lenis.min.js`, `lenis/lenis.css` | MIT | pacote npm `lenis` |

- Ficheiros copiados tal como vêm nos pacotes, sem alterações.
- Decisão P-003 em `project/hub/decisions.md`.
- Para acrescentar plugins GSAP (SplitText, Observer, ScrollTo…), copiar de `gsap@3.15.1/dist/` e registar aqui.
- O pacote npm do GSAP não traz ficheiro de licença; esta consta do `package.json` do pacote e da página indicada.
- A licença do GSAP pode mudar (a versão lida é de 30/05/2025): rever antes de publicar o site.
