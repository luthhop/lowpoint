# DESIGN.md — gosto do Lucas neste projeto

Regras que o Lucas deu ou confirmou. Base geral: `memoria/design/design.md` (curvas, durações, o que não animar). Marca completa: `memoria/decisoes.md`. Aqui fica só o que ele decidiu, com as palavras dele.

## Cor
- **Ink / Paper / White. Forest #1B6B3A só para desconto verificado como real. Ochre #7A5A10 só para o veredito "segura". Sem vermelho.**
  Por quê: verde é conquistado, não decorativo.
  <!-- 05/11 e 28/11/2026: "Forest só para desconto real; Ochre só para 'segura'; sem vermelho" -->
- **Ochre aparece só no carimbo SEGURA. Marca de suspeita (o círculo no −40%) usa a cor do texto da etiqueta, nunca Ochre.**
  Por quê: suspeita ainda não é veredito.
  <!-- 28/11/2026: "Círculo no −40%: Ink. Ochre só no carimbo SEGURA." (a etiqueta é Ink, então o círculo sai na cor do texto dela, branco) -->
- **Muted #999 só em linhas; texto pequeno em #666.** Checável: `tests/landing-redesign.test.mjs`.
  <!-- 15/11/2026 -->
- **Vitrine ao vivo (e qualquer dado real): só Ink e cinzas, sem veredito.**
  <!-- 15/11/2026, reafirmado em 28/11 -->

## Superfícies e tipografia
- **Radius 0. Archivo Black (display, caixa alta), Libre Franklin (corpo), IBM Plex Mono (dados e preços).**
  <!-- 05/11/2026 -->

## Movimento
- **Um objeto protagonista tirado da copy, com um papel por seção. Neste site: a etiqueta de preço.**
  <!-- 28/11/2026: proposta do Lucas, "Não confie na etiqueta. Confira a história." -->
- **A prova chega antes do veredito: o carimbo é sempre o último passo de uma sequência (no hero: etiqueta → círculo → recibo → carimbo).**
  Por quê: o veredito tem que ser conquistado pela evidência.
  <!-- 28/11/2026: "Carimbo FICA no hero, mas como último passo da sequência" -->
- **O carimbo é papel recorrente: pode voltar em outra seção (vereditos), sempre uma vez.**
  <!-- 28/11/2026 -->
- **Rolagem nunca é sequestrada: sem snap, sem trava, sem preventDefault. Animação ligada à rolagem só lê a posição.**
  <!-- 28/11/2026: "Não pode haver sequestro da rolagem." -->
- **Gráfico pequeno de evidência (recibo do hero) fica parado.**
  <!-- 28/11/2026: "A mini-curva do recibo continua parada." -->
- **Direção "galeria tipo Awwwards", sem encher de animação.** Revelar ao rolar só uma vez e nunca em toda seção; `--ease-out` / `--ease-in-out`; nunca ease-in, scale(0) nem `transition: all`; hover só em `(hover: hover) and (pointer: fine)`; `prefers-reduced-motion` sempre. Checável: `tests/landing-redesign.test.mjs`.
  <!-- 28/11/2026, no pedido do redesign -->

## Interação e dados
- **Seleção de produtos reais exibidos é fixa e por critério neutro (um por categoria), nunca pelos que mais se mexeram.**
  Por quê: escolher pelo movimento seria escolher o dado que impressiona.
  <!-- 28/11/2026: "seleção FIXA de 5 produtos, um por categoria ... nunca pelos que mais se mexeram" -->

## Copy
- **Tom sem urgência. Exemplo sempre marcado como ilustrativo e com a história coerente (R$ 3.450 → R$ 6.000 → R$ 3.600 "40% OFF" → R$ 3.200).**
  <!-- 05/11 e 28/11/2026 -->
- **Nome da plataforma só no aviso do rodapé (Termos 4.1).** Checável: `tests/conformidade.test.mjs`.
  <!-- 17/11/2026 -->

## Processo
- **Tela nova: Paper antes do código. Exceção pontual de 28/11: o redesign da landing foi revisado direto no preview da Vercel, porque a mudança é de movimento e o Paper é estático.**
  <!-- 28/11/2026, decisão do Lucas -->
- **Mudança visual grande vai só para PREVIEW; produção muda só depois da aprovação do Lucas.**
  <!-- 28/11/2026 -->
