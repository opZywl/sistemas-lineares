const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'..');
const FUNDO=[17,16,16],LILAS=[206,169,243],AMOSTRAS=16;
const DESENHOS={
 16:{traco:2,margem:2,aba:4,ponto:[2,2,0],colunas:[5,9],linhas:[5,9],reta:true},
 20:{traco:2,margem:3,aba:4,ponto:[2,2,0],colunas:[7,11],linhas:[6,9,12],reta:true},
 24:{traco:2,margem:4,aba:4,ponto:[3,2,0.5],colunas:[8,13],linhas:[7,11,15]},
 32:{traco:3,margem:5,aba:6,ponto:[4,2,0.6],colunas:[11,17],linhas:[10,15,20]},
 40:{traco:3,margem:7,aba:7,ponto:[5,2,0.6],colunas:[14,21],linhas:[13,19,25]},
 48:{traco:4,margem:8,aba:9,ponto:[6,4,1.5],colunas:[16,26],linhas:[14,22,30]},
 64:{traco:5,margem:10,aba:12,ponto:[7,4,1.5],colunas:[22,35],linhas:[21,30,39]},
 128:{traco:8,margem:22,aba:23,ponto:[12,8,2.8],colunas:[48,68],linhas:[44,60,76]},
 256:{traco:16,margem:44,aba:46,ponto:[24,16,5.5],colunas:[96,136],linhas:[88,120,152]},
};
const LINUX=[16,32,48,64,128,256];
const SITE={'icone-192':[192,1,true],'icone-512':[512,1,true],'icone-mascara':[512,0.84,false],'apple-touch-icon':[180,1,false]};

const noRetangulo=(x,y,esquerda,topo,largura,altura,raio)=>{
 const dx=Math.max(esquerda+raio-x,x-(esquerda+largura-raio),0),dy=Math.max(topo+raio-y,y-(topo+altura-raio),0);
 return x>=esquerda&&x<=esquerda+largura&&y>=topo&&y<=topo+altura&&dx*dx+dy*dy<=raio*raio;
};
function noColchete(x,y,lado,desenho){
 const {traco,margem,aba,reta}=desenho,raio=traco/2,deitado=Math.min(x,lado-x);
 if(noRetangulo(deitado,y,margem,margem,traco,lado-2*margem,raio))return true;
 return [margem,lado-margem-traco].some(topo=>noRetangulo(deitado,y,margem,topo,aba,traco,raio)||(reta&&deitado>=margem+raio&&noRetangulo(deitado,y,margem+raio,topo,aba-raio,traco,0)));
}
function ampliar(lado,ocupa){
 const {traco,margem,aba,ponto,colunas,linhas}=DESENHOS[256],escala=lado/256*ocupa,folga=lado*(1-ocupa)/2,noLugar=valor=>valor*escala+folga;
 return {traco:traco*escala,margem:noLugar(margem),aba:aba*escala,ponto:ponto.map(valor=>valor*escala),colunas:colunas.map(noLugar),linhas:linhas.map(noLugar)};
}
function pintar(lado,desenho=DESENHOS[lado],redondo=true){
 const pixels=Buffer.alloc(lado*lado*4),[largura,altura,raio]=desenho.ponto;
 for(let linha=0;linha<lado;linha++)for(let coluna=0;coluna<lado;coluna++){
  let fundo=0,frente=0;
  for(let i=0;i<AMOSTRAS*AMOSTRAS;i++){
   const x=coluna+(i%AMOSTRAS+0.5)/AMOSTRAS,y=linha+(Math.floor(i/AMOSTRAS)+0.5)/AMOSTRAS;
   if(!noRetangulo(x,y,0,0,lado,lado,redondo?lado*0.225:0))continue;
   fundo++;
   if(noColchete(x,y,lado,desenho)||desenho.linhas.some(topo=>desenho.colunas.some(esquerda=>noRetangulo(x,y,esquerda,topo,largura,altura,raio))))frente++;
  }
  const mistura=fundo?frente/fundo:0;
  pixels.set([...FUNDO.map((cor,canal)=>Math.round(cor+(LILAS[canal]-cor)*mistura)),Math.round(255*fundo/AMOSTRAS**2)],(linha*lado+coluna)*4);
 }
 return pixels;
}
function png(lado,pixels){
 const bloco=(tipo,dados)=>{
  const corpo=Buffer.concat([Buffer.from(tipo,'latin1'),dados]),tamanho=Buffer.alloc(4),soma=Buffer.alloc(4);
  tamanho.writeUInt32BE(dados.length);soma.writeUInt32BE(zlib.crc32(corpo));
  return Buffer.concat([tamanho,corpo,soma]);
 };
 const cabecalho=Buffer.alloc(13),linhas=[];
 cabecalho.writeUInt32BE(lado,0);cabecalho.writeUInt32BE(lado,4);cabecalho.set([8,6,0,0,0],8);
 for(let linha=0;linha<lado;linha++)linhas.push(Buffer.from([0]),pixels.subarray(linha*lado*4,(linha+1)*lado*4));
 return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),bloco('IHDR',cabecalho),bloco('IDAT',zlib.deflateSync(Buffer.concat(linhas),{level:9})),bloco('IEND',Buffer.alloc(0))]);
}
function bitmap(lado,pixels){
 const cabecalho=Buffer.alloc(40),cores=Buffer.alloc(lado*lado*4),mascara=Buffer.alloc(Math.ceil(lado/32)*4*lado);
 cabecalho.writeUInt32LE(40,0);cabecalho.writeInt32LE(lado,4);cabecalho.writeInt32LE(lado*2,8);cabecalho.writeUInt16LE(1,12);cabecalho.writeUInt16LE(32,14);cabecalho.writeUInt32LE(cores.length+mascara.length,20);
 for(let linha=0;linha<lado;linha++)for(let coluna=0;coluna<lado;coluna++){
  const origem=(linha*lado+coluna)*4,destino=((lado-1-linha)*lado+coluna)*4;
  cores.set([pixels[origem+2],pixels[origem+1],pixels[origem],pixels[origem+3]],destino);
  if(!pixels[origem+3])mascara[(lado-1-linha)*Math.ceil(lado/32)*4+(coluna>>3)]|=128>>(coluna&7);
 }
 return Buffer.concat([cabecalho,cores,mascara]);
}
function ico(imagens){
 const cabecalho=Buffer.alloc(6+16*imagens.length);
 cabecalho.writeUInt16LE(1,2);cabecalho.writeUInt16LE(imagens.length,4);
 let posicao=cabecalho.length;
 imagens.forEach(({lado,dados},indice)=>{
  const entrada=6+16*indice;
  cabecalho.set([lado%256,lado%256,0,0,1,0,32,0],entrada);
  cabecalho.writeUInt32LE(dados.length,entrada+8);cabecalho.writeUInt32LE(posicao,entrada+12);
  posicao+=dados.length;
 });
 return Buffer.concat([cabecalho,...imagens.map(imagem=>imagem.dados)]);
}
function svg(lado){
 const {traco,margem,aba,ponto:[largura,altura,raio],colunas,linhas}=DESENHOS[lado],cor=canais=>`#${canais.map(canal=>canal.toString(16).padStart(2,'0')).join('')}`;
 const inicio=margem+traco/2,fim=lado-inicio,ponta=margem+aba-traco/2;
 const pontos=linhas.flatMap(y=>colunas.map(x=>`<rect x="${x}" y="${y}" width="${largura}" height="${altura}" rx="${raio}"/>`)).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${lado} ${lado}"><rect width="${lado}" height="${lado}" rx="${lado*0.225}" fill="${cor(FUNDO)}"/><path d="M${ponta} ${inicio}H${inicio}V${fim}H${ponta}M${lado-ponta} ${inicio}H${fim}V${fim}H${lado-ponta}" fill="none" stroke="${cor(LILAS)}" stroke-width="${traco}" stroke-linecap="round" stroke-linejoin="round"/><g fill="${cor(LILAS)}">${pontos}</g></svg>\n`;
}

const gravar=(nome,dados)=>fs.writeFileSync(path.join(root,nome),dados);
const pintados=new Map(Object.keys(DESENHOS).map(Number).map(lado=>[lado,pintar(lado)]));
gravar('assets/app.ico',ico([...pintados].map(([lado,pixels])=>({lado,dados:lado>64?png(lado,pixels):bitmap(lado,pixels)}))));
for(const lado of LINUX)gravar(`native/linux/assets/sistemas-lineares-${lado}.png`,png(lado,pintados.get(lado)));
for(const [nome,[lado,ocupa,redondo]] of Object.entries(SITE))gravar(`site/${nome}.png`,png(lado,pintar(lado,ampliar(lado,ocupa),redondo)));
gravar('assets/icone.svg',svg(256));
console.log(`Ícones gerados: app.ico com ${pintados.size} tamanhos, ${LINUX.length} PNGs do Linux, ${Object.keys(SITE).length} do site e icone.svg`);
