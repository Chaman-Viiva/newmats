import Link from "next/link";
import { Search, ShoppingBag, UserRound, ChevronDown, Menu } from "lucide-react";
import {CartCount} from "@/components/cart-count";

const groups = [
  { title: "Floor mats", links: [["9D TPE floor mats","/collections/9d-tpe-floor-mats"],["Latex & PVC custom fit","/collections/latex-pvc-mats"],["Carpet floor mats","/collections/carpet-floor-mats"],["Universal PVC mats","/collections/universal-pvc-mats"],["7D luxury mats","/collections/7d-luxury-mats"],["Cut-to-fit mat rolls","/collections/mat-rolls"]] },
  { title: "Exterior & cargo", links: [["Trunk mats & liners","/collections/trunk-mats"],["Car covers","/collections/car-covers"],["Boot protection","/collections/boot-protection"]] },
  { title: "Accessories", links: [["Interior accessories","/collections/interior-accessories"],["Key covers","/collections/key-covers"],["LED & lighting","/collections/led-lighting"],["Car care","/collections/car-care"],["Perfumes & fragrances","/collections/fragrances"],["Flooring","/collections/flooring"]] }
];
export default function SiteHeader(){return <>
  <div className="announcement">Complimentary delivery on orders above Rs. 15,000 <span>·</span> Designed for the roads you drive</div>
  <header className="site-header">
    <div className="container header-main">
      <Link href="/" className="brand">MOTORA<span>.</span><small>DRIVE IN COMFORT</small></Link>
      <form className="header-search" action="/search"><Search size={16}/><input name="q" aria-label="Search products" placeholder="Search mats, accessories, your vehicle…"/><button type="submit" aria-label="Search">↵</button></form>
      <div className="header-actions"><Link href="/account" aria-label="Account"><UserRound size={19}/></Link><Link href="/cart" aria-label="Shopping bag"><ShoppingBag size={19}/><CartCount/></Link></div>
    </div>
    <nav className="category-nav"><div className="container category-nav-inner">
      <Link href="/shop" className="nav-all"><Menu size={15}/> Shop all</Link>
      {groups.map(g=><details className="nav-dropdown" key={g.title}><summary>{g.title}<ChevronDown size={13}/></summary><div className="mega-menu"><div className="mega-heading"><span className="eyebrow">SHOP BY CATEGORY</span><b>{g.title}</b><p>Explore carefully selected essentials for your car.</p><Link href="/shop">View all products ↗</Link></div><div className="mega-links">{g.links.map(([name,href])=><Link key={href} href={href}>{name}<span>↗</span></Link>)}</div><div className="mega-promo"><img src="https://sehgalmotorsports.pk/cdn/shop/files/71D64TqpzWL._AC_SL1500.jpg?v=1744811149" alt="Textured all-weather car floor mat"/><b>Find the right fit</b><p>Choose your vehicle to discover compatible mats.</p><Link href="/#vehicle-finder">Find my mats →</Link></div></div></details>)}
      <Link href="/pages/our-story">Our story</Link><Link href="/pages/contact">Contact</Link>
    </div></nav>
  </header>
</>}
