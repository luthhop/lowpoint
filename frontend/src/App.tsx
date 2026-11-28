import { useEffect, useState, type ReactNode } from 'react';
import { PriceChart } from './components/PriceChart';
import { useOnceVisible, useStory } from './hooks/useMotion';
import { cardView, formatWhen, loadPainel } from './lib/painel.mjs';
import { PAINEL_URL } from './lib/painel-url';
import { vitrineProdutos } from './lib/vitrine.mjs';
import { discountPercent, formatPrice } from './lib/price-curve.mjs';
import demo from './data/demo-history.json';

const REPOSITORY = 'https://github.com/luthhop/lowpoint';
const BOT_INVITE = 'https://t.me/lowpointbr_bot?start=beta';
const realPrice = demo.points.at(-1)!.priceCents;
const facadePrice = demo.points.at(-2)!.priceCents;
const realDiscount = discountPercent(realPrice, demo.baselineCents);

function Wordmark() {
  return <span className="wordmark">LOWPOINT<span className="wordmark-dot">.</span></span>;
}

function GithubLink({ children = 'GitHub', className = '' }: { children?: ReactNode; className?: string }) {
  return <a className={className} href={REPOSITORY} target="_blank" rel="noopener noreferrer">{children}<span className="link-arrow" aria-hidden="true">↗</span><span className="sr-only"> (abre em nova aba)</span></a>;
}

function InviteLink({ children = 'Quero testar', className = '' }: { children?: ReactNode; className?: string }) {
  return <a className={className} href={BOT_INVITE} target="_blank" rel="noopener noreferrer">{children}<span className="link-arrow" aria-hidden="true">↗</span><span className="sr-only"> (abre o bot no Telegram em nova aba)</span></a>;
}

function SectionTitle({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return <div className="section-title"><p className="eyebrow">{eyebrow}</p><h2>{children}</h2></div>;
}

// Protagonista: a etiqueta. Hero = sequência etiqueta → círculo → recibo → carimbo
// (a prova chega antes do veredito). A mini-curva do recibo fica parada.
function PriceEvidence() {
  return <div className="evidence-scene" aria-label="Exemplo de desconto maquiado no PS5 Digital">
    <div className="evidence-dossier mono"><span>Dossiê 001 — PS5 Digital</span><span>Exemplo ilustrativo</span></div>
    <div className="offer-tag">
      <div className="tag-top mono"><span>Black Friday</span><span>Oferta</span></div>
      <p className="tag-discount"><span className="discount-ring">−40%<svg className="investigation-mark" viewBox="0 0 430 175" preserveAspectRatio="none" fill="none" aria-hidden="true"><path vectorEffect="non-scaling-stroke" pathLength="1" d="M25 153C12 101 68 42 187 32C306 19 405 47 405 94C405 146 290 164 182 158C91 156 36 133 39 100" /></svg></span></p>
      <p className="tag-price mono">{formatPrice(facadePrice, true)}</p>
      <p className="tag-original mono">Preço riscado: <del>{formatPrice(demo.crossedOutCents, true)}</del></p>
    </div>
    <div className="evidence-receipt">
      <div className="receipt-heading mono"><span>O histórico conta outra história</span><span>Ago → Nov</span></div>
      <PriceChart small />
      <div className="receipt-result"><p className="mono"><span>Antes: {formatPrice(demo.baselineCents)}</span><span>Agora: {formatPrice(facadePrice)}</span></p><strong>{formatPrice(facadePrice - demo.baselineCents)} a mais.</strong></div>
    </div>
    <span className="verdict-stamp stamp-hold">Segura.</span>
  </div>;
}

function Hero() {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="hero-inner container">
      <div className="hero-copy">
        <p className="eyebrow"><span className="desktop-copy">Não confie na etiqueta. Confira a história.</span><span className="mobile-copy">Não confie na etiqueta.</span></p>
        <h1 id="hero-title">Tem<br />desconto<br />que engana.</h1>
        <p className="hero-description"><span className="desktop-copy">Preço riscado impressiona. Histórico não mente.<br />O Lowpoint acompanha o produto que você quer e entrega o veredito no Telegram.</span><span className="mobile-copy">A gente confere o histórico.<br />Você recebe o veredito no Telegram.</span></p>
        <p className="hero-live">Veja ao vivo os preços que o Lowpoint está vigiando. O bot no Telegram está em beta fechado, por convite. <a className="text-link" href="/ao-vivo/">Ver a vitrine ao vivo<span className="link-arrow" aria-hidden="true">→</span></a></p>
      </div>
      <PriceEvidence />
      <div className="hero-actions">
        <div className="action-row"><GithubLink className="button">Ver o código</GithubLink><InviteLink className="text-link invite-link">Quero testar</InviteLink></div>
        <p className="hero-motto mono">Sem gritaria. Sem “corre!”. Com dados.</p>
        <p className="mobile-copy hero-caption mono">Exemplo ilustrativo · preços fictícios<br />Histórico de preços · Telegram · código aberto</p>
      </div>
    </div>
    <div className="hero-strip container mono"><span>Histórico de preços · Telegram · código aberto</span><span>Exemplo ilustrativo. Preços fictícios.</span><a href="#historia">Role para ver a história <span aria-hidden="true">↓</span></a></div>
  </section>;
}

const acts = [
  { date: 'Ago — 14 Nov', title: 'O preço normal', text: 'Meses no mesmo patamar. Essa é a referência antes da alta.', data: `Preço normal: ${formatPrice(demo.baselineCents)}`, tone: 'normal' },
  { date: '15 Nov', title: 'A alta antes da oferta', text: 'Doze dias antes da Black Friday, o preço sobe 74%. Sem aviso. O futuro preço riscado acaba de aparecer.', data: `${formatPrice(demo.baselineCents)} → ${formatPrice(demo.crossedOutCents)}`, tone: 'normal' },
  { date: '27 Nov — Black Friday', title: 'A queda que engana', text: `“40% OFF” sobre um riscado de ${formatPrice(demo.crossedOutCents)}. Mas ${formatPrice(facadePrice)} é ${formatPrice(facadePrice - demo.baselineCents)} acima do que custava antes.`, data: `Antes da alta: ${formatPrice(demo.baselineCents)} · agora: ${formatPrice(facadePrice)}`, tone: 'normal' },
  { date: '02 Dez', title: 'O preço cai. A dúvida também.', text: `${formatPrice(realPrice)}: ${realDiscount}% abaixo do preço normal e abaixo do alvo de ${formatPrice(demo.targetCents)}. Menor preço desde que começamos a monitorar.`, data: `Desconto real: −${realDiscount}%`, tone: 'real' },
];

// Mesma etiqueta do hero, presa ao lado dos atos. Cada ato mostra uma face.
function StoryTag() {
  return <div className="story-tag">
    <div className="tag-top mono"><span>PS5 Digital</span><span>Exemplo</span></div>
    <div className="story-faces">
      <div className="story-face face-1"><p className="face-price mono">{formatPrice(demo.baselineCents)}</p><p className="face-note mono">Sem promoção</p></div>
      <div className="story-face face-2"><p className="face-price mono">{formatPrice(demo.crossedOutCents)}</p><p className="face-note mono">+74% em 12 dias</p></div>
      <div className="story-face face-3"><p className="face-price mono">−40% · {formatPrice(facadePrice)}</p><p className="face-note mono">de <span className="face-struck">{formatPrice(demo.crossedOutCents)}<span className="strike" /></span></p></div>
      <div className="story-face face-4"><p className="face-price mono">{formatPrice(realPrice)}<span className="face-dot" /></p><p className="face-note mono">−{realDiscount}% do normal</p></div>
    </div>
  </div>;
}

function Anatomy() {
  const { sectionRef, figureRef } = useStory();
  return <section id="historia" ref={sectionRef} className="anatomy" aria-labelledby="history-title">
    <div className="container">
      <div className="anatomy-heading"><h2 id="history-title">O que a etiqueta<br />não te conta.</h2><p className="mono section-aside">Mesmo PS5. Mesmo histórico.<br />Exemplo ilustrativo, preços fictícios.</p></div>
      <div className="anatomy-body">
        <div className="anatomy-figure" ref={figureRef} data-act="4" aria-hidden="true">
          <StoryTag />
          <div className="story-chart"><PriceChart real mode="story" /><div className="story-baseline mono"><span>Antes da alta</span><span>{formatPrice(demo.baselineCents)}</span></div></div>
        </div>
        <ol className="anatomy-acts">{acts.map((act, i) => <li key={act.date} className={`act tone-${act.tone}`} data-act-index={i}>
          <p className="act-date mono"><span className="act-index">Ato {i + 1} · </span>{act.date}</p>
          <h3>{act.title}</h3>
          <p className="act-text">{act.text}</p>
          <p className="act-data mono">{act.data}</p>
        </li>)}</ol>
      </div>
    </div>
  </section>;
}

function AlertPreview() {
  return <section id="alerta" className="alert-section dark" aria-labelledby="alert-title">
    <div className="container alert-layout"><div className="alert-intro"><p className="eyebrow">Do histórico para o teu Telegram</p><h2 id="alert-title">O veredito chega.<br />A decisão é tua.</h2><p>Você escolhe o produto e quanto quer pagar.<br />O Lowpoint acompanha o preço e confere a história.</p></div>
      <article className="alert-preview" aria-label="Trecho ilustrativo de um alerta do Lowpoint"><header><strong>Pode ir</strong><span className="mono">Lowpoint / Telegram</span></header><p className="alert-product mono"><span className="desktop-copy">PS5 Digital</span><span className="mobile-copy">PS5</span> · {formatPrice(realPrice, true)}</p><p>Bateu teu alvo de {formatPrice(demo.targetCents, true)}. Esse é de verdade. Pode ir.<br />Menor preço desde que começamos a monitorar. Mesmo depois de subirem antes, tá {realDiscount}% abaixo do normal.</p><p className="alert-disclaimer mono">Trecho do alerta · exemplo com preços fictícios</p></article>
    </div>
  </section>;
}

const steps = [
  ['Manda o link', 'Escolhe um produto de catálogo e manda o link no Telegram.'],
  ['A gente vigia', 'Diz quanto quer pagar. O preço é coletado a cada hora (na Black Friday, a cada 15 minutos).'],
  ['Recebe o veredito', 'Quando os critérios são atingidos, o alerta chega com contexto: pode ir, segura ou monitorando.'],
];

// Três estados da mesma etiqueta, lado a lado e parados: juntos já explicam o fluxo.
function StepVisual({ index }: { index: number }) {
  if (index === 0) return <div className="step-visual"><div className="command"><span className="mono">Você</span><code>/adicionar<br />…/p/MLB57081243<br />3300 PS5</code></div></div>;
  if (index === 1) return <div className="step-visual"><div className="mini-tag"><span className="mono">PS5 Digital</span><strong className="mono">{formatPrice(demo.baselineCents)}</strong><PriceChart small /></div></div>;
  return <div className="step-visual"><div className="mini-tag"><span className="mono">PS5 Digital</span><strong className="mono">{formatPrice(realPrice)}</strong></div><span className="verdict-stamp stamp-real stamp-small">Pode ir.</span></div>;
}

function HowItWorks() {
  return <section id="como-funciona" className="how section-pad" aria-labelledby="how-title"><div className="container">
    <div className="section-heading"><SectionTitle eyebrow="Como funciona"><span id="how-title">Entra um link.<br />Sai um veredito.</span></SectionTitle><p className="section-aside">Um produto que você quer.<br />Um preço que faz sentido pra você.<br />O histórico ajuda a decidir.</p></div>
    <ol className="steps">{steps.map(([title, text], i) => <li key={title}><StepVisual index={i} /><span className="step-number mono" aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
    <div className="how-actions"><div className="action-row"><InviteLink className="button">Quero testar</InviteLink><GithubLink className="text-link">Ver o código</GithubLink></div><p className="demo-note mono">Demonstração ilustrativa. O bot está em beta por convite.</p></div>
  </div></section>;
}

const verdicts = [
  { label: 'Pode ir', title: 'Desconto com histórico.', description: 'Novo menor preço, pelo menos 5% abaixo do preço normal. O desconto passa pelos critérios do Lowpoint.', tone: 'real', note: 'PS5 Digital', tag: formatPrice(realPrice) },
  { label: 'Segura', title: 'A conta não fecha.', description: 'A queda parece maior do que é. O histórico não sustenta o desconto anunciado.', tone: 'hold', note: 'PS5 Digital · −40%', tag: formatPrice(facadePrice) },
  { label: 'Monitorando', title: 'Ainda sem sinal verde.', description: 'Falta histórico ou o preço ainda não atende aos critérios de desconto real. Se bater teu alvo, o bot pode avisar.', tone: 'normal', note: 'PS5 Digital', tag: formatPrice(demo.baselineCents) },
];

function Verdicts() {
  const listRef = useOnceVisible<HTMLDListElement>('is-stamped');
  return <section id="vereditos" className="verdicts section-pad" aria-labelledby="verdicts-title"><div className="container"><div className="section-heading"><SectionTitle eyebrow="Os vereditos"><span id="verdicts-title">Três respostas.<br />Nenhuma pressão.</span></SectionTitle><p className="section-aside">O selo vem do histórico.<br />A decisão continua sendo tua.<br /><span className="mono verdict-note">Etiquetas: exemplo ilustrativo.</span></p></div>
    <dl className="verdict-list" ref={listRef}>{verdicts.map(item => <div key={item.tone} className={`verdict-row tone-${item.tone}`}>
      <div className="verdict-visual" aria-hidden="true"><div className="mini-tag"><span className="mono">{item.note}</span><strong className="mono">{item.tag}</strong></div><span className={`verdict-stamp stamp-${item.tone} stamp-small`}>{item.label}.</span></div>
      <dt>{item.label}</dt><dd><h3>{item.title}</h3><p>{item.description}</p></dd>
    </div>)}</dl>
  </div></section>;
}

const questions = [
  ['Preciso criar conta?', 'Não. O Lowpoint está em beta por convite: toca em “Quero testar”, o bot abre no Telegram e teu pedido chega pra gente. A abertura geral fica para a próxima fase.'],
  ['Já posso usar o bot?', 'O Lowpoint está em beta por convite, com vagas liberadas aos poucos. Toca em “Quero testar” pra pedir a tua. O código está aberto no GitHub.'],
  ['Funciona com qualquer link?', 'Nesta versão, usamos links de produtos de catálogo: aqueles com /p/MLB no endereço. Links de anúncios individuais ainda não são aceitos.'],
  ['Quando chega um alerta?', 'As coletas são programadas a cada hora (na Black Friday, a cada 15 minutos). Você recebe um aviso quando o veredito muda. Se o veredito se repetir, o bot só avisa de novo quando o preço cair mais 3%, e um “Segura” repetido chega no máximo 1 vez por dia. Nunca passa de 1 aviso por hora por produto.'],
  ['E se ainda não houver histórico?', 'Antes de completar sete dias de monitoramento, o bot pode avisar que o alvo foi atingido, mas não afirma que encontrou um desconto real.'],
  ['Como trata ofertas suspeitas?', 'O Lowpoint compara os preços para filtrar ofertas muito abaixo do padrão e informa quando alguma foi ignorada. Vale conferir o vendedor e as condições da oferta.'],
  ['Você ganha comissão se eu comprar?', 'Hoje não há links de afiliado. A regra do projeto é que uma comissão nunca influencie o veredito.'],
];

type Produto = { id: string; nome: string; categoria: string; url: string; preco_atual: string | null; disponivel: boolean; poucas_ofertas: boolean; vs_referencia_pct: string | null };
type Painel = { ultima_coleta: string | null; referencia: { fim: string; parcial: boolean }; produtos: Produto[] };

// Só aparece com o painel no ar (interruptor PAINEL_ENABLED no projeto lowpoint).
// Começa escondido para nunca chamar para uma vitrine desligada. Seleção fixa de
// 5 (lib/vitrine.mjs). Sem veredito e sem Forest/Ochre, igual à /ao-vivo.
function LiveShowcase() {
  const [painel, setPainel] = useState<Painel | null>(null);
  useEffect(() => {
    let alive = true;
    loadPainel(fetch, PAINEL_URL).then(res => { if (alive && res.status === 'ok') setPainel(res.data as Painel); });
    return () => { alive = false; };
  }, []);
  if (!painel) return null;
  const chosen: Produto[] = vitrineProdutos(painel.produtos);
  if (!chosen.length) return null;
  return <section className="live-callout section-pad" aria-labelledby="live-callout-title"><div className="container">
    <div className="live-callout-inner"><div><p className="eyebrow">Vitrine / preços reais</p><h2 id="live-callout-title">Os preços reais, agora.</h2><p>5 dos 20 produtos vigiados de hora em hora, um por categoria, comparados com a referência de antes da Black Friday.</p></div>
      <a className="button" href="/ao-vivo/">Ver as 20 na vitrine ao vivo<span className="link-arrow" aria-hidden="true">→</span></a></div>
    <ul className="live-tags">{chosen.map(p => {
      const v = cardView(p, painel.referencia);
      return <li key={p.id} className={`live-tag ${v.state === 'indisponivel' ? 'live-tag--off' : ''}`}>
        <span className="live-tag-cat mono">{p.categoria}</span>
        <h3>{p.nome}</h3>
        {v.state === 'indisponivel' ? <p className="live-tag-price mono">{v.status}</p> : <><p className="live-tag-price mono">{v.price}</p><p className="live-tag-pct mono">{v.pct}</p></>}
        <a className="live-tag-link mono" href={p.url} target="_blank" rel="noopener noreferrer">ver anúncio<span className="link-arrow" aria-hidden="true">↗</span><span className="sr-only"> (abre em nova aba)</span></a>
      </li>;
    })}</ul>
    {painel.ultima_coleta && <p className="live-when mono">Última coleta: {formatWhen(painel.ultima_coleta)} · atualiza de hora em hora</p>}
  </div></section>;
}

function FAQ() {
  return <section id="perguntas" className="faq section-pad" aria-labelledby="faq-title"><div className="container faq-layout"><div className="faq-intro"><SectionTitle eyebrow="Perguntas frequentes"><span id="faq-title">Perguntas<br />sem rodeio.</span></SectionTitle><p>Tudo que você precisa saber<br />sobre esta versão do Lowpoint.</p><p className="eyebrow">Fase atual / beta por convite</p></div><div className="faq-items">{questions.map(([q, a], i) => <details key={q} name="lowpoint-faq" open={i === 0 || undefined}><summary>{q}<span className="faq-symbol" aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div></section>;
}

// A etiqueta volta só com o preço verdadeiro: sem riscado, sem "% OFF".
function FinalCTA() {
  return <section className="final-cta dark section-pad" aria-labelledby="cta-title"><div className="container">
    <div className="cta-top"><div><p className="eyebrow">Código aberto / em desenvolvimento</p><h2 id="cta-title">Antes de comprar,<br />confere a história.</h2></div>
      <div className="true-tag" aria-label={`Etiqueta ilustrativa: só o preço verdadeiro, ${formatPrice(realPrice)}`}><span className="mono">PS5 Digital · exemplo</span><strong className="mono">{formatPrice(realPrice)}<span className="face-dot" /></strong><span className="mono">Menor preço desde o início</span></div></div>
    <div className="cta-bottom"><p>O Lowpoint está em desenvolvimento.<br />Acompanhe o código, as decisões e a evolução do projeto.</p><div className="action-row"><GithubLink className="button button--light">Ver o código</GithubLink><InviteLink className="text-link">Quero testar</InviteLink></div></div>
    <p className="cta-live"><a className="text-link" href="/ao-vivo/">Ou só olha a vitrine ao vivo.</a></p>
  </div></section>;
}

export default function App() {
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header id="inicio" className="site-header"><div className="container header-inner"><a href="#inicio" aria-label="Lowpoint, início"><Wordmark /></a><nav aria-label="Navegação principal"><a href="#como-funciona">Como funciona</a><a href="#vereditos">Os vereditos</a><a href="#perguntas">Perguntas</a><InviteLink className="nav-invite">Quero testar</InviteLink><GithubLink>Ver o código</GithubLink></nav></div></header>
    <main id="conteudo" tabIndex={-1}><Hero /><Anatomy /><AlertPreview /><HowItWorks /><Verdicts /><LiveShowcase /><FAQ /><FinalCTA /></main>
    <footer className="site-footer dark"><div className="container footer-inner"><a href="#inicio" aria-label="Voltar ao início"><Wordmark /></a><span className="mono footer-notice">O Lowpoint usa a API oficial de catálogo do Mercado Livre. É um projeto independente: não pertence à plataforma nem é aprovado por ela.</span><GithubLink className="mono" /></div></footer>
  </>;
}
