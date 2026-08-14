# REGISTRO DE ASSETS E IMAGENS — HL ADVOCACIA

Este documento cataloga a organização dos recursos visuais do projeto, detalhando o destino de cada arquivo, formato e finalidade.

---

## 1. Diretório de Mídias

Todas as imagens e mídias estáticas do projeto estão localizadas em:  
`/public/images/`

---

## 2. Estrutura e Nomenclatura dos Arquivos

| Arquivo | Formato | Dimensão Recomendada | Finalidade no Site | Status Atual |
| :--- | :--- | :--- | :--- | :--- |
| `dr-hermenegildo.webp` | WebP | 800 x 1000 px | Foto oficial do Dr. Hermenegildo Lucas da Silva na seção do advogado e hero | Imagem vetorial/editorial de alta qualidade estilizada como fallback elegante até substituição pela foto real |
| `hl-advocacia-fachada.webp` | WebP | 1200 x 800 px | Imagem da fachada do escritório para a galeria e localização | Asset editorial arquitetônico de alto padrão |
| `hl-advocacia-recepcao.webp` | WebP | 1200 x 800 px | Imagem da recepção / sala de espera na galeria | Asset editorial de ambiente jurídico corporativo |
| `hl-advocacia-escritorio-01.webp` | WebP | 1200 x 800 px | Sala de atendimento e reuniões | Asset editorial de sala de conferência/atendimento |
| `hl-advocacia-escritorio-02.webp` | WebP | 1200 x 800 px | Biblioteca jurídica / gabinete | Asset editorial de biblioteca jurídica sóbria |
| `logo.svg` | SVG | Vetorial | Logotipo oficial da HL Advocacia com tipografia refinada | Criado com tipografia nobre (serif/sans moderna) e monograma HL discreto |
| `favicon.svg` / `favicon.ico` | SVG / ICO | 32 x 32 px | Ícone da aba do navegador | Símbolo HL minimalista em tons de azul escuro e dourado sóbrio |
| `og-image.jpg` | JPG | 1200 x 630 px | Imagem de compartilhamento em redes sociais (Open Graph) | Card institucional oficial com tipografia, nome do Dr. Hermenegildo e OAB/RO 1497 |

---

## 3. Diretrizes de Performance e Acessibilidade

1. **Formatos Otimizados:** Uso prioritário de WebP/SVG com compressão adequada para carregamento ultrarrápido em redes móveis (3G/4G/5G).
2. **Lazy Loading:** Todas as imagens abaixo da primeira dobra utilizam `loading="lazy"` e `decoding="async"`.
3. **Imagens Responsivas:** Imagens com `width` e `height` explícitos para eliminar Cumulative Layout Shift (CLS).
4. **Textos Alternativos (Alt Text):** Textos descritivos precisos e contextuais para leitores de tela e acessibilidade WCAG.
5. **Substituição Fácil:** O cliente poderá simplesmente substituir os arquivos em `/public/images/` com os mesmos nomes para atualizar as fotos instantaneamente no site.
