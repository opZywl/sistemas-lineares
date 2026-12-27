const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),REPO='https://github.com/opZywl/sistemas-lineares/blob/main/';
const arquivos=[...new Set(execFileSync('git',['ls-files','-z','--cached','--others','--exclude-standard'],{cwd:root,encoding:'utf8'}).split('\0'))].filter(nome=>nome&&fs.existsSync(path.join(root,nome)));
const existe=nome=>arquivos.includes(nome)||arquivos.some(arquivo=>arquivo.startsWith(nome.replace(/\/?$/,'/')));
const ler=nome=>fs.readFileSync(path.join(root,nome),'utf8').replace(/\r\n/g,'\n');
const semBlocos=texto=>texto.replace(/^```[^\n]*\n[\s\S]*?^```$/gm,''),semCodigo=texto=>semBlocos(texto).replace(/`[^`\n]*`/g,'');
const titulos=texto=>[...semBlocos(texto).matchAll(/^(#{1,6}) +(.+?) *$/gm)].map(([,nivel,titulo])=>[nivel.length,titulo]);
const ancoras=nome=>{
 const vezes=new Map();
 return titulos(ler(nome)).map(([,titulo])=>{
  const base=titulo.replace(/!?\[([^\]]*)\]\([^)]*\)/g,'$1').toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu,'').replace(/ /g,'-'),vez=vezes.get(base)??0;
  vezes.set(base,vez+1);
  return vez?`${base}-${vez}`:base;
 });
};

const documentos=arquivos.filter(nome=>nome.endsWith('.md')),usados=new Set();
let links=0;
for(const nome of documentos){
 const texto=semCodigo(ler(nome));
 const alvos=[...texto.matchAll(/\]\(([^)\s]+)\)/g),...texto.matchAll(/(?:href|src)="([^"]+)"/g)].map(([,alvo])=>alvo);
 for(const alvo of alvos){
  const daqui=alvo.startsWith(REPO);
  if(!daqui&&/^[a-z]+:/.test(alvo))continue;
  const [caminho,ancora]=(daqui?alvo.slice(REPO.length):alvo).split('#');
  const destino=caminho?path.posix.normalize(path.posix.join(daqui?'':path.posix.dirname(nome),decodeURI(caminho))).replace(/\/$/,''):nome;
  assert.ok(existe(destino),`${nome}: o link ${alvo} leva a um arquivo que não existe`);
  if(ancora)assert.ok(destino.endsWith('.md')&&ancoras(destino).includes(decodeURIComponent(ancora)),`${nome}: ${destino} não tem o título do link ${alvo}`);
  usados.add(destino);
  links++;
 }
 if(nome!=='CHANGELOG.md')for(const [,caminho] of semBlocos(ler(nome)).matchAll(/`([\w.-]+(?:\/[\w.-]+)+\/?)`/g)){
  if(existe(caminho.split('/')[0])&&!caminho.startsWith('native/target/'))assert.ok(existe(caminho),`${nome}: ${caminho} não existe`);
 }
}
for(const [,caminho] of ler('.github/scripts/notas-da-release.ps1').matchAll(/\$base\/([^)\s]+)/g))assert.ok(existe(caminho),`as notas da release apontam para ${caminho}, que não existe`);
for(const imagem of arquivos.filter(nome=>nome.startsWith('docs/assets/')))assert.ok(usados.has(imagem),`${imagem} não aparece em nenhum documento`);

const forma=nome=>{
 const texto=semBlocos(ler(nome)),contar=padrao=>[...texto.matchAll(padrao)].length;
 return {
  titulos:titulos(ler(nome)).map(([nivel])=>nivel),
  tabelas:contar(/^\|/gm),
  itens:contar(/^ *(?:[-*]|\d+\.) /gm),
  imagens:contar(/<img /g),
  links:contar(/\]\([^)\s]+\)|href="/g),
  blocos:[...ler(nome).matchAll(/^```(\w*)\n/gm)].map(([,tipo])=>tipo)
 };
};
const PARES={
 'README.md':'README.pt-BR.md',
 'CONTRIBUTING.md':'docs/pt-BR/CONTRIBUTING.md',
 'SECURITY.md':'docs/pt-BR/SECURITY.md',
 'CODE_OF_CONDUCT.md':'docs/pt-BR/CODE_OF_CONDUCT.md',
 'docs/INSTALL.md':'docs/pt-BR/INSTALANDO.md',
 'docs/BUILD.md':'docs/pt-BR/COMPILANDO.md',
 'docs/ARCHITECTURE.md':'docs/pt-BR/ARQUITETURA.md'
};
const SO_EM_PORTUGUES=['CHANGELOG.md','docs/pt-BR/APRESENTACAO.md','.github/pull_request_template.md'];
for(const [ingles,portugues] of Object.entries(PARES))assert.deepEqual(forma(portugues),forma(ingles),`${portugues} acompanha ${ingles}`);
assert.deepEqual(documentos.filter(nome=>!SO_EM_PORTUGUES.includes(nome)).sort(),Object.entries(PARES).flat().sort(),'cada documento existe nos dois idiomas');
console.log(`PASS: ${links} links em ${documentos.length} documentos, nos dois idiomas`);
