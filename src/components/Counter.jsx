import { useState } from 'react';
import { Minus, Plus, RotateCcw } from 'lucide-react';
export default function Counter(){
 const [count,setCount]=useState(0);
 return <section className="rounded-2xl border border-white/10 bg-zinc-900/70 p-5">
 <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold tracking-[.2em] text-lime-300">PARTE 1 · EXERCÍCIO GUIADO</p><h2 className="mt-1 text-lg font-semibold">Contador com useState</h2><p className="mt-1 text-sm text-zinc-400">Cada clique atualiza o estado e provoca uma nova renderização.</p></div><span className="rounded-full bg-lime-300/10 px-3 py-1 text-xs text-lime-300">Estado: {count}</span></div>
 <div className="mt-5 flex items-center gap-3"><button aria-label="Diminuir" onClick={()=>setCount(c=>c-1)} className="rounded-xl border border-white/10 p-3 hover:bg-white/10"><Minus size={18}/></button><strong className="min-w-14 text-center text-3xl tabular-nums">{count}</strong><button aria-label="Aumentar" onClick={()=>setCount(c=>c+1)} className="rounded-xl bg-lime-300 p-3 text-zinc-950 hover:bg-lime-200"><Plus size={18}/></button><button onClick={()=>setCount(0)} className="ml-auto flex items-center gap-2 text-sm text-zinc-400 hover:text-white"><RotateCcw size={15}/> Zerar</button></div></section>;
}