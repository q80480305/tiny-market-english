const esc = (value: string): string => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);

const palettes: Record<string, string> = {
  apple: '#ef6b62', banana: '#f2c84b', grape: '#9579c9', orange: '#f18b43', strawberry: '#e96b7d', watermelon: '#55aa72',
  cat: '#e49a68', dog: '#c9895d', duck: '#e6c04a', rabbit: '#d79ab7', cow: '#80ad83', elephant: '#8aa6c5',
  bread: '#c88b4e', rice: '#e5d9ba', egg: '#e7c96e', milk: '#82bfd0', cheese: '#e8b63e', soup: '#de896a',
  happy: '#e8bd42', sad: '#78a6d0', angry: '#df796c', sleepy: '#9585bd', surprised: '#62b8aa', calm: '#63a6af',
};

const fruitIds = new Set(['apple', 'banana', 'grape', 'orange', 'strawberry', 'watermelon']);
const animalIds = new Set(['cat', 'dog', 'duck', 'rabbit', 'cow', 'elephant']);
const feelingIds = new Set(['happy', 'sad', 'angry', 'sleepy', 'surprised', 'calm']);

function art(id: string, color: string): string {
  if (fruitIds.has(id)) {
    if (id === 'banana') return `<path d="M27 16c4 17 14 25 30 25 9 0 15-3 18-9-11 5-22 2-29-9-4-6-7-10-13-12Z" fill="${color}" stroke="#9b6b32" stroke-width="2"/><path d="M28 15c-2-5 2-8 6-7M68 32c5 2 8-1 9-5" fill="none" stroke="#5f8b52" stroke-width="3" stroke-linecap="round"/>`;
    if (id === 'grape') return `<g fill="${color}" stroke="#6f4f94" stroke-width="1.5"><circle cx="36" cy="29" r="7"/><circle cx="51" cy="29" r="7"/><circle cx="29" cy="41" r="7"/><circle cx="43" cy="42" r="7"/><circle cx="57" cy="42" r="7"/><circle cx="36" cy="54" r="7"/><circle cx="50" cy="54" r="7"/></g><path d="M43 23c2-9 9-12 17-10-3 6-8 10-17 10Z" fill="#63a56e"/>`;
    if (id === 'watermelon') return `<path d="M18 34a34 34 0 0 0 68 0Z" fill="#ef6e72" stroke="#3a9b68" stroke-width="6"/><path d="M20 34h64" stroke="#f9d873" stroke-width="4"/><g fill="#4a7658"><ellipse cx="36" cy="43" rx="2" ry="5"/><ellipse cx="51" cy="51" rx="2" ry="5"/><ellipse cx="66" cy="43" rx="2" ry="5"/></g>`;
    return `<circle cx="52" cy="44" r="25" fill="${color}" stroke="#a85a49" stroke-width="2"/><path d="M51 20c-2-8 4-12 11-11M57 18c7-4 12-1 14 5" fill="none" stroke="#4c8c5c" stroke-width="4" stroke-linecap="round"/><path d="M42 39h2M61 39h2M48 51c4 3 8 3 12 0" fill="none" stroke="#7c3f45" stroke-width="2.5" stroke-linecap="round"/>`;
  }
  if (animalIds.has(id)) return `<circle cx="52" cy="45" r="26" fill="${color}" stroke="#815c55" stroke-width="2"/><path d="M30 28 26 12l15 10M74 28l4-16-15 10" fill="${color}" stroke="#815c55" stroke-width="2" stroke-linejoin="round"/><circle cx="43" cy="43" r="3" fill="#3a3940"/><circle cx="62" cy="43" r="3" fill="#3a3940"/><path d="M48 55c3 3 7 3 10 0" fill="none" stroke="#70484a" stroke-width="2.5" stroke-linecap="round"/>`;
  if (feelingIds.has(id)) return `<circle cx="52" cy="44" r="28" fill="${color}" stroke="#6e7d91" stroke-width="2"/><circle cx="43" cy="40" r="3" fill="#3b4653"/><circle cx="62" cy="40" r="3" fill="#3b4653"/>${id === 'happy' ? '<path d="M39 51c7 9 19 9 26 0"' : id === 'sad' ? '<path d="M41 59c6-7 16-7 22 0"' : id === 'angry' ? '<path d="M39 56c7-5 19-5 26 0"' : id === 'surprised' ? '<circle cx="52" cy="54" r="6"' : '<path d="M41 54c7 5 15 5 22 0"'} fill="none" stroke="#5b4f5f" stroke-width="3" stroke-linecap="round"/>`;
  if (id === 'red' || id === 'blue' || id === 'yellow' || id === 'green' || id === 'purple' || id === 'orange-color') return `<rect x="24" y="20" width="56" height="48" rx="10" fill="${color}" stroke="#ffffff" stroke-width="4"/><path d="M34 58h36" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
  if (id === 'bread' || id === 'rice' || id === 'egg' || id === 'milk' || id === 'cheese' || id === 'soup') return `<path d="M26 45c0-13 11-23 26-23s26 10 26 23v12H26Z" fill="${color}" stroke="#8e674d" stroke-width="2"/><path d="M34 43c6-5 10 4 16-1s10 5 18 0" fill="none" stroke="#fff4d6" stroke-width="3" stroke-linecap="round"/>`;
  return `<circle cx="52" cy="44" r="27" fill="${color}" stroke="#6b8790" stroke-width="2"/><path d="M35 48h34M40 38h2M62 38h2" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`;
}

export function svgIcon(id: string, color = palettes[id] ?? '#72b7aa', label = ''): string {
  const safeId = esc(id);
  return `<svg class="svg-icon svg-icon-${safeId}" viewBox="0 0 104 88" role="img" aria-label="${esc(label)}" data-art-id="${safeId}" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="96" height="80" rx="22" fill="#fffdf5" stroke="${color}" stroke-opacity=".28" stroke-width="3"/>${art(id, color)}</svg>`;
}

export function categoryIcon(id: string): string {
  const map: Record<string, string> = { fruits: 'strawberry', animals: 'cat', food: 'soup', colors: 'rainbow', feelings: 'happy', body: 'hands', family: 'home-family', transport: 'bus', nature: 'flower', toys: 'kite', home: 'book' };
  const iconId = map[id] ?? id;
  if (iconId === 'rainbow') return `<svg class="svg-icon" viewBox="0 0 104 88" role="img" aria-label="彩虹" xmlns="http://www.w3.org/2000/svg"><path d="M18 68a34 34 0 0 1 68 0" fill="none" stroke="#f08072" stroke-width="9"/><path d="M26 68a26 26 0 0 1 52 0" fill="none" stroke="#f1c34d" stroke-width="9"/><path d="M34 68a18 18 0 0 1 36 0" fill="none" stroke="#69b58c" stroke-width="9"/></svg>`;
  if (id === 'ear') return `<svg class="svg-icon" viewBox="0 0 104 88" role="img" aria-label="聆听" xmlns="http://www.w3.org/2000/svg"><path d="M62 64c-3 8-8 12-15 9-8-4-7-15-9-23-2-8-8-13-7-22 1-15 16-23 30-17 10 4 15 15 14 26" fill="#f1b790" stroke="#996c59" stroke-width="4" stroke-linecap="round"/><path d="M57 29c7-3 13 2 12 9-1 5-7 7-9 12-2 5 1 9-4 12-5 3-10-1-10-6" fill="none" stroke="#a87862" stroke-width="4" stroke-linecap="round"/></svg>`;
  if (id === 'puzzle') return `<svg class="svg-icon" viewBox="0 0 104 88" role="img" aria-label="拼图" xmlns="http://www.w3.org/2000/svg"><path d="M23 24h18c-3-10 2-15 10-15s13 6 10 15h19v18c10-3 15 2 15 10s-6 13-15 10v17H61c3-10-2-15-10-15s-13 6-10 15H23V60c-10 3-15-2-15-10s6-13 15-10Z" fill="#9a7fd0" stroke="#68558c" stroke-width="3" stroke-linejoin="round"/></svg>`;
  if (id === 'number') return `<svg class="svg-icon" viewBox="0 0 104 88" role="img" aria-label="数字" xmlns="http://www.w3.org/2000/svg"><path d="M36 17 29 70M63 17 56 70M22 36h52M18 55h52" fill="none" stroke="#dcaa39" stroke-width="8" stroke-linecap="round"/></svg>`;
  return svgIcon(iconId, palettes[iconId], id);
}
