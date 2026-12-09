export class Produto {
 constructor(public nome:string, public origem:string, public marca:string, public descricao:string, public imagem:string, public volume:string, public preco:number, public estoque:number) {}
 static from(b:any):Produto {
  if (!b || typeof b !== 'object') throw Error('Dados inválidos');
  const str=(v:unknown,max:number)=>{if(typeof v!=='string'||v.length>max)throw Error('Texto inválido');return v.trim()};
  const p=new Produto(str(b.nome,200),str(b.origem,30),str(b.marca,100),str(b.descricao??'',4000),str(b.imagem??'',2000),str(b.volume??'',100),b.preco,b.estoque);
  if(!p.nome||!p.marca||!['Nacionais','Árabes','Importados'].includes(p.origem)||!Number.isFinite(p.preco)||p.preco<0||p.preco>9999999999.99||!Number.isInteger(p.estoque)||p.estoque<0||p.estoque>2147483647||(p.imagem&&!/^https:\/\//i.test(p.imagem)))throw Error('Dados inválidos');
  return p;
 }
}
