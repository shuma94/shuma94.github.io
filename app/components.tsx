import Link from 'next/link';
const nav = [['Home','/'],['Research','/research'],['Publications','/publications'],['Teaching','/teaching'],['Activities','/activities']];
export function Header(){return <header className="site-header"><div className="shell nav-wrap"><nav aria-label="Main navigation">{nav.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav><Link href="/" className="wordmark">Shu Ma</Link></div></header>}
export function PageTitle({eyebrow,title,intro}:{eyebrow:string;title:string;intro:string}){return <section className="page-title shell"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{intro}</p></section>}
