import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });

const pages = [
  { url: 'http://localhost:3031', name: 'home' },
  { url: 'http://localhost:3031/servicios/laboral', name: 'laboral' },
  { url: 'http://localhost:3031/nosotros', name: 'nosotros' },
  { url: 'http://localhost:3031/contacto', name: 'contacto' },
  { url: 'http://localhost:3031/blog', name: 'blog' },
];

for (const p of pages) {
  await page.goto(p.url, { waitUntil: 'networkidle', timeout: 20000 });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `C:\\Users\\Mateo\\screenshot-${p.name}.png`, fullPage: false });
  console.log('Captured: ' + p.name);
}

await browser.close();
