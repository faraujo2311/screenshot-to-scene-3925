export const gameConfig = { demo: true, roomExpiryHours: 2, matchExpiryHours: 24, sabotageCooldown: 5000, reactionCooldown: 1000, highlightBonus: 40 };
export const words = [{ word: 'Girafa', category: 'Animais', difficulty: 'Fácil', icon: '🦒' }, { word: 'Helicóptero', category: 'Transportes', difficulty: 'Médio', icon: '🚁' }, { word: 'Montanha-russa', category: 'Lugares', difficulty: 'Difícil', icon: '🎢' }];
export const cards = [
 { id: 'color', name: 'Rouba-cor', icon: '🎨', category: 'Sabotagem', description: 'Bloqueia a cor rosa por 10 segundos.', duration: 10, tone: 'danger' },
 { id: 'invert', name: 'Mundo Invertido', icon: '🙃', category: 'Sabotagem', description: 'Vira o quadro do desenhista por 5 segundos.', duration: 5, tone: 'pink' },
 { id: 'giant', name: 'Pincel Gigante', icon: '🖌️', category: 'Sabotagem', description: 'Um pincel enorme por 10 segundos.', duration: 10, tone: 'danger' },
 { id: 'shield', name: 'Escudo', icon: '🛡️', category: 'Defesa', description: 'Bloqueia a próxima sabotagem por 15 segundos.', duration: 15, tone: 'blue' },
 { id: 'time', name: 'Tempo Extra', icon: '⏳', category: 'Defesa', description: 'Mais 10 segundos para terminar sua obra.', duration: 10, tone: 'blue' },
 { id: 'hint', name: 'Pista Secreta', icon: '💡', category: 'Vantagem', description: 'Revela uma letra da palavra, só para você.', duration: 0, tone: 'yellow' },
] as const;
export type CardId = typeof cards[number]['id'];
export const palette = ['#222039','#ef4444','#f97316','#fde047','#34d399','#22d3ee','#60a5fa','#7950ce','#ec4899','#a16207','#a3a3a3','#ffffff'];
