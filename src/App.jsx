import { useState } from 'react';
import { ArrowDown, ArrowUpRight, ShoppingBag, Sparkles } from 'lucide-react';
import { products } from './data/products';
import Counter from './components/Counter';
import ProductCard from './components/ProductCard';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
export default function App(){
 const [cart,setCart]=useState([]);const [checkoutOpen,setCheckoutOpen]=useState(false);
 function addToCart(product){setCart(current=>{const exists=current.find(item=>item.id===product.id);return exists?current.map(item=>item.id===product.id?{...item,quantity:item.quantity+1}:item):[...current,{...product,quantity:1}]})}
 function removeFromCart(id){setCart(current=>current.filter(item=>item.id!==id))}
 function changeQuantity(id,amount){setCart(current=>current.map(item=>item.id===id?{...item,quantity:item.quantity+amount}:item).filter(item=>item.quantity>0))}
 const quantity=cart.reduce((sum,item)=>sum+item.quantity,0);
 return <div className="min-h-screen bg-zinc-950 text-zinc-100">
 <header className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/90 backdrop-blur-xl"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"><a href="#" className="text-xl font-black tracking-tight">forma<span className="text-lime-300">.</span></a><a href="#carrinho" className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm hover:border-lime-300/50"><ShoppingBag size={16}/> Carrinho <span className="rounded-full bg-lime-300 px-2 py-0.5 text-xs font-bold text-zinc-950">{quantity}</span></a></div></header>
 <main className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
 <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 via-zinc-900 to-lime-950/40 p-7 sm:p-12"><div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-lime-300/10 blur-3xl"/><div className="relative max-w-2xl"><span className="inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-3 py-1.5 text-xs font-semibold text-lime-300"><Sparkles size={13}/> SIMPLES. FUNCIONAL. INTUITIVO.</span><h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-6xl">Escolhas que fazem parte do <span className="text-lime-300">seu dia.</span></h1><p className="mt-5 max-w-lg text-base leading-7 text-zinc-400">Explore produtos, adicione ao carrinho e finalize seu pedido em poucos passos.</p><a href="#produtos" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-lime-300 px-5 py-3 font-bold text-zinc-950 hover:bg-lime-200">Explorar produtos <ArrowDown size={17}/></a></div></section>
 <div className="mt-10"><Counter/></div>
 <section id="produtos" className="mt-14"><div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold tracking-[.2em] text-lime-300">NOSSA SELEÇÃO</p><h2 className="mt-2 text-2xl font-bold sm:text-3xl">Produtos em destaque</h2></div><span className="text-sm text-zinc-500">{products.length} produtos</span></div><div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{products.map(product=><ProductCard key={product.id} product={product} onAdd={addToCart}/>)}</div></section>
 <section className="mt-14 grid gap-6 lg:grid-cols-[1fr_360px]"><div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6"><p className="text-xs font-bold tracking-[.2em] text-lime-300">COMPRA COM FACILIDADE</p><h2 className="mt-2 text-2xl font-bold">Tudo pronto para você.</h2><p className="mt-3 max-w-lg text-sm leading-6 text-zinc-400">Adicione ou remova produtos, ajuste quantidades e acompanhe o total do pedido em tempo real.</p><a href="#produtos" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-lime-300">Voltar aos produtos <ArrowUpRight size={16}/></a></div><Cart items={cart} onRemove={removeFromCart} onChangeQuantity={changeQuantity} onCheckout={()=>setCheckoutOpen(true)}/></section>
 <footer className="mt-16 border-t border-white/10 py-7 text-center text-xs text-zinc-600">Projeto acadêmico · React + useState + Tailwind CSS</footer></main>
 {checkoutOpen&&<Checkout onClose={()=>setCheckoutOpen(false)} onComplete={()=>setCart([])}/>}</div>;
}