// Vitrine na landing: seleção FIXA (decisoes.md, 28/11/2026), um produto por
// categoria: o primeiro de cada grupo na tabela de memoria/analise-bf.md, sem os
// 3 pessoais. Nunca escolhida pelos que mais se mexeram.
export const VITRINE_IDS = [
  'MLB75001430', // TV e áudio: TV LG 50 QNED70
  'MLB47111905', // Celular e computador: Galaxy A36 256GB
  'MLB19672271', // Casa: Air fryer Xiaomi 3,5L
  'MLB28083897', // Games: DualSense Cobalt
  'MLB26967981', // Controle: Pilha Duracell AA (2)
];

/** Os produtos da seleção, na ordem fixa; os que faltarem no JSON ficam de fora. */
export function vitrineProdutos(produtos) {
  return VITRINE_IDS.map(id => produtos.find(p => p.id === id)).filter(Boolean);
}
