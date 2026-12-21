/**
 * Generates site photos from docs/image-plan.json with Gemini (via Vercel AI Gateway).
 * Run where the gateway is reachable, with AI_GATEWAY_API_KEY set:
 *   npm i --no-save ai sharp && node scripts/generate-images.mjs home|pages|all [outDir]
 * Existing outputs are skipped, so the run can be resumed.
 */
import { generateText } from 'ai';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const plan = JSON.parse(await fs.readFile('docs/image-plan.json', 'utf8'));
const which = process.argv[2] ?? 'all';
const outDir = process.argv[3] ?? 'out-images';
const slug = (u) => u.replace(/^\//, '').replace(/\//g, '--');
const targets = plan.images.filter((i) => (which === 'home' ? i.url.startsWith('home:') : which === 'pages' ? !i.url.startsWith('home:') : true));

const SIZES = { hero: [1600, 561, '21:9'], thumb: [320, 200, '16:9'], card: [960, 480, '16:9'], page: [1600, 900, '16:9'] };
const kindOf = (file) => (file.includes('/hero-') ? 'hero' : file.includes('/thumb-') ? 'thumb' : file.includes('/card-') ? 'card' : 'page');

let ok = 0, failed = 0;
for (const img of targets) {
  const file = img.file ?? `public/img/pages/${slug(img.url)}.webp`;
  const dest = path.join(outDir, file);
  try { await fs.access(dest); ok++; continue; } catch { /* not generated yet */ }
  const [w, h, aspect] = SIZES[kindOf(file)];
  let image;
  for (let attempt = 1; attempt <= 3 && !image; attempt++) {
    try {
      const res = await generateText({
        model: plan.model,
        prompt: `${img.prompt} ${plan.style}`,
        providerOptions: { google: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: aspect } } },
      });
      image = res.files?.find((f) => f.mediaType?.startsWith('image/'));
      if (!image) console.error(`NOIMG ${img.url} attempt ${attempt}: ${res.text?.slice(0, 120)}`);
    } catch (e) {
      console.error(`ERR ${img.url} attempt ${attempt}: ${e.message?.slice(0, 200)}`);
    }
  }
  if (!image) { failed++; continue; }
  await fs.mkdir(path.dirname(dest), { recursive: true });
  await sharp(Buffer.from(image.uint8Array)).resize(w, h, { fit: 'cover', position: 'attention' }).webp({ quality: 82 }).toFile(dest);
  ok++;
  console.log(`OK ${img.url} -> ${file}`);
}
console.log(`DONE ok=${ok} failed=${failed} of ${targets.length}`);
