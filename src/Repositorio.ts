import {createClient} from '@supabase/supabase-js';
import {Produto} from './Produto.js';
export function cliente(token?:string){return createClient(process.env.SUPABASE_URL!,process.env.SUPABASE_ANON_KEY!,{auth:{persistSession:false,autoRefreshToken:false},global:token?{headers:{Authorization:`Bearer ${token}`}}:undefined});}
export class Repositorio {
 constructor(private db:ReturnType<typeof cliente>){}
 async catalogo(){const {data,error}=await this.db.from('catalogo_publico').select('*').order('nome');if(error)throw error;return data;}
 async listar(){const {data,error}=await this.db.from('produtos').select('*').order('nome');if(error)throw error;return data;}
 async salvar(p:Produto,id?:number){const q=id?this.db.from('produtos').update({nome:p.nome,origem:p.origem,marca:p.marca,descricao:p.descricao,imagem:p.imagem,volume:p.volume,preco:p.preco,ativo:true}).eq('id',id):this.db.from('produtos').insert({...p,ativo:true});const {data,error}=await q.select().maybeSingle();if(error)throw error;return data;}
 async desativar(id:number){const {data,error}=await this.db.from('produtos').update({ativo:false}).eq('id',id).select('id').maybeSingle();if(error)throw error;return data;}
}
