import type {VercelRequest,VercelResponse} from '@vercel/node';
import {cliente} from '../src/Repositorio.js';
class Gestao {
 constructor(private db:ReturnType<typeof cliente>){}
 async executar(modulo:string,method:string,b:any){
  let q;
  if(method==='GET'){
   if(modulo==='clientes')q=this.db.from('clientes').select('*').order('nome');
   else if(modulo==='marcas')q=this.db.from('marcas').select('*').order('nome');
   else if(modulo==='origens')q=this.db.from('origens').select('*').order('nome');
   else if(modulo==='vendas')q=this.db.from('vendas').select('*,clientes(nome),itens_venda(*),pagamentos(*)').order('id',{ascending:false});
   else if(modulo==='estoque')q=this.db.from('movimentacoes').select('*,produtos(nome)').order('id',{ascending:false});
   else throw Error('Módulo inválido');
  }else if(method==='DELETE'){
   if(modulo==='marcas')q=this.db.from('marcas').delete().eq('origem',b.origem).eq('nome',b.nome).select().single();
   else if(modulo==='origens')q=this.db.from('origens').delete().eq('nome',b.nome).select().single();
   else throw Error('Módulo inválido');
  }else if(method==='POST'){
   if(modulo==='clientes'){
    const p={nome:String(b.nome??'').trim(),cpf:String(b.cpf??'').replace(/\D/g,''),telefone:String(b.telefone??'').replace(/\D/g,''),email:String(b.email??'').trim()};
    if(!p.nome||p.nome.length>200||!/^\d{11}$/.test(p.cpf)||!/^\d{10,11}$/.test(p.telefone)|| (p.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)))throw Error('Confira nome, CPF, telefone e e-mail');
    q=b.id?this.db.from('clientes').update(p).eq('id',b.id).select().single():this.db.from('clientes').insert(p).select().single();
   }else if(modulo==='marcas')q=this.db.from('marcas').insert({origem:b.origem,nome:String(b.nome??'').trim()}).select().single();
   else if(modulo==='origens')q=this.db.from('origens').insert({nome:String(b.nome??'').trim()}).select().single();
   else if(modulo==='estoque')q=this.db.rpc('ajustar_estoque',{p_id:b.id,p_delta:b.delta,p_motivo:b.motivo});
   else if(modulo==='vendas'){if(b.confirmado!==true)throw Error('Confirme o recebimento presencial');q=this.db.rpc('registrar_venda',{p_cliente:b.cliente,p_itens:b.itens,p_forma:b.forma});}
   else throw Error('Módulo inválido');
  }else throw Error('Método inválido');
  const {data,error}=await q;if(error)throw Error(error.code==='23505'?'Registro duplicado':error.code==='23503'?'Existem registros vinculados. Transfira os produtos ou remova as marcas vazias primeiro.':error.message);return data;
 }
}
export default async function handler(req:VercelRequest,res:VercelResponse){res.setHeader('Cache-Control','no-store');try{const token=req.headers.authorization?.match(/^Bearer (.+)$/)?.[1];if(!token)return res.status(401).end();const db=cliente(token);const {data,error}=await db.auth.getUser(token);if(error||!data.user)return res.status(401).end();const role=data.user.app_metadata.role;if(!['admin','vendedor'].includes(role))return res.status(403).end();const m=String(req.query.modulo);if(req.method!=='GET'&&['marcas','origens','estoque'].includes(m)&&role!=='admin')return res.status(403).end();return res.json(await new Gestao(db).executar(m,req.method??'',req.body??{}));}catch(e){return res.status(400).json({erro:e instanceof Error?e.message:'Falha na operação'});}}
