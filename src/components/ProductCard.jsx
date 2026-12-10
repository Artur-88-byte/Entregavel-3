import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
const money=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
export default function ProductCard({product,onAdd}){
 const [added,setAdded]=useState(false);
 function add(){onAdd(product);setAdded(true);window.setTimeout(()=>setAdded(false),1100)}
 return <article className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/70 transition hover:-translate-y-1 hover:border-lime-300/30">
 <div className={`flex h-40 items-center justify-center bg-gradient-to-br ${product.color}`}><span className="text-7xl" role="img" aria-label={product.name}>{product.emoji}</span></div>
 <div className="p-5"><p className="text-[10px] font-bold tracking-[.2em] text-lime-300">{product.category}</p><h3 className="mt-2 text-lg font-semibold">{product.name}</h3><p className="mt-1 min-h-10 text-sm leading-5 text-zinc-400">{product.description}</p>
 <div className="mt-5 flex items-center justify-between gap-3"><strong className="text-lg">{money(product.price)}</strong><button onClick={add} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition ${added?'bg-emerald-400 text-zinc-950':'bg-lime-300 text-zinc-950 hover:bg-lime-200'}`}>{added?<><Check size={16}/> Adicionado</>:<><Plus size={16}/> Adicionar</>}</button></div></div></article>;
}