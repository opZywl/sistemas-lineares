const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),origem=path.join(root,'site'),destino=path.join(root,'_site');
const SITE='https://opzywl.github.io/sistemas-lineares/',PARTES=['cabeca.html','pe.html','fim.html'];
const ler=nome=>fs.readFileSync(path.join(origem,nome),'utf8').trim().replaceAll('__SITE__',SITE);
const [cabeca,pe,fim]=PARTES.map(ler);

let pagina=fs.readFileSync(path.join(root,'SistemasLineares.html'),'utf8');
for(const [marca,trecho] of [['</head>',cabeca],['</main>',pe],['</body>',fim]]){
 if(pagina.split(marca).length!==2)throw Error(`A página precisa ter um único ${marca}.`);
 pagina=pagina.replace(marca,()=>trecho+marca);
}

fs.rmSync(destino,{recursive:true,force:true});
fs.mkdirSync(destino,{recursive:true});
fs.writeFileSync(path.join(destino,'index.html'),pagina);
const copiados=fs.readdirSync(origem).filter(nome=>nome!=='sw.js'&&!PARTES.includes(nome)).sort();
for(const nome of copiados)fs.copyFileSync(path.join(origem,nome),path.join(destino,nome));
const versao=['index.html',...copiados].reduce((soma,nome)=>soma.update(fs.readFileSync(path.join(destino,nome))),createHash('sha256')).digest('hex').slice(0,12);
const guardar=['./',...copiados.filter(nome=>nome!=='social.png')];
fs.writeFileSync(path.join(destino,'sw.js'),ler('sw.js').replace('__VERSAO__',versao).replace('__ARQUIVOS__',JSON.stringify(guardar))+'\n');
console.log(`Site montado em _site: ${copiados.length+2} arquivos, versão ${versao}`);
