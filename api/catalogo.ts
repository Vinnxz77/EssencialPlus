import type {VercelRequest,VercelResponse} from '@vercel/node';
import {cliente,Repositorio} from '../src/Repositorio.js';
export default async function handler(req:VercelRequest,res:VercelResponse){if(req.method!=='GET')return res.status(405).end();try{return res.json(await new Repositorio(cliente()).catalogo())}catch(e){console.error(e);return res.status(500).json({erro:'Falha no catálogo'})}}
