import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';

// Resuelve desde la raíz del proyecto: el build empaqueta este archivo en otra carpeta.
const require = createRequire(path.join(process.cwd(), 'package.json'));
const font = (file) => readFileSync(require.resolve(`@fontsource/${file}`));
const fonts = [
  { name: 'Playfair', weight: 500, style: 'normal', data: font('playfair-display/files/playfair-display-latin-500-normal.woff') },
  { name: 'Playfair', weight: 700, style: 'normal', data: font('playfair-display/files/playfair-display-latin-700-normal.woff') },
  { name: 'Mono', weight: 700, style: 'normal', data: font('jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff') },
];

const INK = '#15171c';
const RED = '#c42e1a';
const box = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

/** Imagen de 1200×630 para compartir: titular sobre papel, con la marca del diario. */
export async function renderOgImage({ title, kicker, date }) {
  const size = title.length > 85 ? 54 : title.length > 55 ? 64 : 76;
  const svg = await satori(
    box({ width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'space-between', background: '#f7f3ea', color: INK, padding: '54px 64px', borderBottom: `18px solid ${RED}` }, [
      box({ justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: `4px solid ${INK}`, paddingBottom: 18 }, [
        box({ fontFamily: 'Playfair', fontWeight: 700, fontSize: 60, lineHeight: 1 }, [
          box({}, 'ia'), box({ color: RED }, 'po'), box({ fontFamily: 'Mono', fontSize: 24, alignSelf: 'flex-end', marginLeft: 6 }, '.cl'),
        ]),
        box({ fontFamily: 'Mono', fontSize: 22 }, date),
      ]),
      box({ flexDirection: 'column' }, [
        box({ fontFamily: 'Mono', fontSize: 24, color: RED, marginBottom: 20 }, `// ${kicker.toUpperCase()}`),
        box({ fontFamily: 'Playfair', fontWeight: 500, fontSize: size, lineHeight: 1.12 }, title),
      ]),
      box({ fontFamily: 'Mono', fontSize: 22 }, 'Menos hype, más IA aplicada. Desde Chile.'),
    ]),
    { width: 1200, height: 630, fonts }
  );
  return sharp(Buffer.from(svg)).png().toBuffer();
}
