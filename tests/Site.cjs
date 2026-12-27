const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),site=path.join(root,'_site'),SITE='https://opzywl.github.io/sistemas-lineares/';
execFileSync(process.execPath,[path.join(root,'tools/build-site.cjs')],{stdio:'inherit'});
const ler=nome=>fs.readFileSync(path.join(site,nome),'utf8'),existe=nome=>fs.existsSync(path.join(site,nome));
const medidas=nome=>{
 const dados=fs.readFileSync(path.join(site,nome));
 assert.equal(dados.subarray(1,4).toString('latin1'),'PNG',`${nome} é um PNG`);
 return [dados.readUInt32BE(16),dados.readUInt32BE(20)];
};

const pagina=ler('index.html'),original=fs.readFileSync(path.join(root,'SistemasLineares.html'),'utf8');
const [cabeca]=pagina.split('</head>');
assert.ok(pagina.length>original.length&&original.split(/<\/head>|<\/main>|<\/body>/).every(parte=>pagina.includes(parte)),'o site traz a versão HTML inteira');
for(const marca of ['rel="canonical"','rel="manifest"','rel="icon"','og:image"','<title>'])assert.equal(cabeca.split(marca).length,2,`um único ${marca}`);
for(const arquivo of fs.readdirSync(site).filter(nome=>/\.(html|js|webmanifest)$/.test(nome)))assert.ok(!/__[A-Z]+__/.test(ler(arquivo)),`${arquivo} sem marcador por preencher`);
for(const [,endereco] of cabeca.matchAll(/<link[^>]*href="(?!data:|https?:)([^"]+)"/g))assert.ok(existe(endereco),`${endereco} existe`);
const [,social]=/og:image" content="([^"]+)"/.exec(cabeca);
assert.ok(social.startsWith(SITE)&&existe(social.slice(SITE.length)),'a imagem de compartilhamento existe');
assert.deepEqual(medidas(social.slice(SITE.length)),[1200,630]);
assert.deepEqual(medidas('apple-touch-icon.png'),[180,180]);

const manifesto=JSON.parse(ler('manifest.webmanifest'));
for(const icone of manifesto.icons)assert.equal(medidas(icone.src).join('x'),icone.sizes,`${icone.src} no tamanho declarado`);
assert.deepEqual([...new Set(manifesto.icons.map(icone=>icone.sizes))],['192x192','512x512']);

const [,lista]=/addAll\((\[[^\]]*\])\)/.exec(ler('sw.js'));
for(const nome of JSON.parse(lista))assert.ok(nome==='./'||existe(nome),`${nome} existe para uso sem internet`);
console.log('PASS: site com a versão HTML inteira, ícones, manifesto e uso sem internet');
