// Adapt the Figma layer exports without flattening their text or artwork.
import { mkdirSync, readFileSync, writeFileSync, existsSync, copyFileSync, statSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import ts from 'typescript';

const sourceRoot = '.figma/design-context';
mkdirSync('src/frames', { recursive: true });
mkdirSync('public/assets', { recursive: true });
const frames = {
  home: { root: '16086', remove: ['16138'], links: { 16124: '/about' } },
  projects: { root: '16735', remove: ['16790'], links: { 16739: '/case-alice', 16749: '/case-blue', 16760: '/case-bayer' } },
  about: { root: '16285', remove: ['16286'], links: { 16314: 'tel:+79855453875', 16320: 'mailto:hotpotty96@gmail.com' } },
  contacts: { root: '16719', remove: ['16720', '16734'], links: { 16733: 'tel:+79855453875' } },
  blue: { root: '9498', remove: ['9499', '9788'], links: { 9614: '/flow-blue', 9786: '/case-bayer', 9787: '/case-alice' } },
  alice: { root: '10987', remove: ['11258'], links: { 11161: '/flow-alice', 11256: '/case-blue', 11257: '/case-bayer' } },
  bayer: { root: '9792', remove: ['10986'], links: {
    10973: '/contacts', 10975: '#bayer-9954', 10977: '#bayer-10082', 10978: '#bayer-10166',
    10979: '#bayer-10295', 10980: '#bayer-10775', 10984: '/case-alice', 10985: '/case-blue',
  } },
  flowblue: { root: '7801', remove: ['8017', '8018'], links: {} },
  flowalice: { root: '8021', remove: ['8135', '8136'], links: {} },
};
const primaryHeadings = new Set(['16117', '16292', '9508', '10996', 'I1:9797;1:8924']);
const headings = new Set(['9560', '9565', '9613', '9623', '9784', '11107', '11112', '11159', '11176', '11254', '10982',
  '9809', '9813', '9954', '9980', '10082', '10166', '10295', '10696', '10775', '10870']);
const bayerHeadings = new Set(['9813', '9954', '9980', '10082', '10166', '10295', '10696', '10775', '10870']);
const desktopOnly = new Set(['10971']);
function fileFormat(file) {
  const bytes = readFileSync(file).subarray(0, 12);
  if (bytes.toString('ascii', 0, 3) === 'GIF') return 'gif';
  if (bytes.toString('ascii', 4, 8) === 'ftyp') return 'video';
  return '';
}

for (const [name, config] of Object.entries(frames)) {
  let source = readFileSync(`${sourceRoot}/${name}/design_context.tsx`, 'utf8');
  const file = ts.createSourceFile(`${name}.tsx`, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];
  const assetVariables = new Map();
  const set = (start, end, value) => edits.push({ start, end, value });
  const replace = (node, value) => set(node.getStart(file), node.end, value);
  const attr = (node, key) => node.attributes.properties.find((p) => ts.isJsxAttribute(p) && p.name.getText(file) === key);
  function visit(node, inPage = false) {
    if (ts.isFunctionDeclaration(node) && node.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword)) inPage = true;
    if (ts.isVariableDeclaration(node) && node.initializer) {
      const path = node.initializer.getText(file);
      const match = path.match(/^(?:`\$\{assetPathPrefix\}|"(https:\/\/www\.figma\.com\/api\/mcp\/asset\/[^/"]+))\/([^`"]+)[`"]$/);
      if (match) assetVariables.set(node.name.getText(file), { node, url: match[1], file: match[2] });
    }
    if (ts.isJsxElement(node) || ts.isJsxSelfClosingElement(node)) {
      const opening = ts.isJsxElement(node) ? node.openingElement : node;
      const closing = ts.isJsxElement(node) ? node.closingElement : null;
      const tag = opening.tagName.getText(file);
      const klass = attr(opening, 'className');
      const id = attr(opening, 'data-node-id')?.initializer?.text?.replace(/^1:/, '');
      const nodeName = attr(opening, 'data-name')?.initializer?.text;
      const href = attr(opening, 'href');
      const src = attr(opening, 'src')?.initializer?.expression?.getText(file);
      const extra = [];
      let newTag = tag;
      if (config.remove.includes(id) || (inPage && name === 'about' && tag === 'Frame2') ||
          /^(?:Status ?Bar(?: - .+)?|Home ?Indicator|iOS Status Bar)$/i.test(nodeName ?? '')) {
        replace(node, ''); return;
      }
      if (name === 'home' && id === '16137') {
        replace(node, '<div className="home-carousel absolute left-[-213px] top-[205px] w-[666px]"><HomeCarousel /></div>'); return;
      }
      if (name === 'home' && (nodeName === 'hampter' || id === '16847') && tag === 'button') newTag = 'div';
      if (primaryHeadings.has(id) && tag === 'p') newTag = 'h1';
      if (headings.has(id) && tag === 'p') newTag = 'h2';
      if (bayerHeadings.has(id)) extra.push(`id="bayer-${id}"`);
      if (id === config.root) extra.push(`data-portfolio-frame="${name}"`);
      if (desktopOnly.has(id)) extra.push('data-desktop-only');
      if (config.links[id]) {
        newTag = 'a';
        extra.push(`href="${config.links[id]}"`);
        if (id === '9614' || id === '11161') extra.push('aria-label="Открыть схему пользовательского пути"');
        if (id === '10973') extra.push('aria-label="Контакты"');
      } else if (inPage && tag === 'button') {
        newTag = 'div';
      } else if (inPage && tag === 'a' && !href) {
        newTag = 'div';
      }
      if (inPage && name === 'bayer' && tag === 'Frame3' && node.getText(file).includes('property1="1"')) {
        replace(node, '<a className="flex min-h-11 items-center justify-center rounded-[18px] bg-[#f0fafb] p-2.5 text-[24px] text-[#555] font-display" href="#bayer-9813">Главная</a>'); return;
      }
      if (href && attr(opening, 'target')?.initializer?.text === '_blank') extra.push('rel="noopener noreferrer"');
      if (attr(opening, 'role')?.initializer?.text === 'button') {
        replace(attr(opening, 'role'), '');
        if (attr(opening, 'tabIndex')) replace(attr(opening, 'tabIndex'), '');
      }
      if (tag === 'img') {
        newTag = 'FrameImage';
        if (['imgLogo1', ...(name === 'blue' ? ['img01124', 'img01121', 'img012331', 'img012232', 'img161'] : [])].includes(src)) {
          newTag = 'LoopingGif';
          extra.push(`altText="${src === 'imgLogo1' ? '' : 'Анимация интерфейса нейроустройства'}"`);
          if (attr(opening, 'alt')) replace(attr(opening, 'alt'), '');
        }
      }
      if (name === 'alice' && nodeName === 'screen' && ts.isJsxSelfClosingElement(node) &&
          /I1:(11188|11191|11213|11216|11239|11242);/.test(attr(opening, 'data-node-id')?.initializer?.text ?? '')) {
        const slot = id.match(/^I1:(\d+)/)[1];
        newTag = 'DemoSlot';
        extra.push(`slot="alice-${slot}"`);
      }
      if (name === 'bayer' && id === '10972' && klass?.initializer?.text) {
        replace(klass.initializer, JSON.stringify(klass.initializer.text + ' pointer-events-auto'));
      } else if (name === 'bayer' && opening.parent?.parent &&
          ts.isJsxElement(opening.parent.parent) && attr(opening.parent.parent.openingElement, 'data-node-id')?.initializer?.text === '1:10971' &&
          klass?.initializer?.text) {
        replace(klass.initializer, JSON.stringify(klass.initializer.text.replace('pointer-events-auto', 'pointer-events-none')));
      }
      if (newTag !== tag) {
        replace(opening.tagName, newTag);
        if (closing) replace(closing.tagName, newTag);
      }
      if (extra.length) {
        const i = opening.end - (ts.isJsxSelfClosingElement(opening) ? 2 : 1);
        set(i, i, ` ${extra.join(' ')}`);
      }
    }
    ts.forEachChild(node, (n) => visit(n, inPage));
  }
  visit(file);
  for (const { node, url, file: filename } of assetVariables.values()) {
    let runtime = `/assets/${filename}`;
    let output = `public${runtime}`;
    const local = `${sourceRoot}/${name}/assets/${filename}`;
    if (existsSync(local)) {
      if (existsSync(output) && !readFileSync(output).equals(readFileSync(local))) {
        mkdirSync(`public/assets/${name}`, { recursive: true });
        runtime = `/assets/${name}/${filename}`;
        output = `public${runtime}`;
      }
      if (!existsSync(output)) copyFileSync(local, output);
    } else if (!existsSync(output) && url) {
      execFileSync('curl', ['-fsSL', '--retry', '2', '-o', output, `${url}/${filename}`]);
    }
    if (!existsSync(output) || statSync(output).size === 0) throw new Error(`Missing asset ${filename}`);
    const type = fileFormat(output);
    replace(node.initializer, JSON.stringify(runtime));
    if (type === 'video') console.warn(`Video bytes detected: ${filename}`);
  }
  // Match the exported typography while still providing explicit fallback stacks.
  for (const edit of edits.sort((a, b) => b.start - a.start)) {
    source = source.slice(0, edit.start) + edit.value + source.slice(edit.end);
  }
  source = source
    .replace(/^const assetPathPrefix = .+;\n/m, '')
    .replace(/\bfont-\[(['"])([^'"\]]+:[^'"\]]+)\1\]/g, (_value, _quote, face) =>
      `[font-family:var(--face-${face.toLowerCase().replace(/[_ :]/g, '-')})]`);
  const imports = `import { FrameImage, LoopingGif, DemoSlot } from '../FrameMedia';\n`;
  if (name === 'home') source = `import { Carousel } from '../Carousel';\n${source}
function HomeCarousel() {
  return <Carousel arrows={[imgPhStarFourFill1, imgPhStarFourFill2]} slides={[
    <Shablon1 key="alice" className="home-slide absolute inset-0 h-[449px] w-[916px]" />,
    <Shablon key="bayer" className="home-slide absolute inset-0 h-[449px] w-[916px]" />,
    <Shablon1 key="blue" className="home-slide absolute inset-0 h-[449px] w-[916px]" property1="_3" />,
  ]} />;
}
`;
  writeFileSync(`src/frames/${name}.tsx`, imports + source);
}
