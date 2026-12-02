import Link from "next/link";

const services = [
  ["💼", "Shaqo raadis", "Raadi fursado shaqo oo kugu habboon.", "/jobs"],
  ["👥", "Shaqaale qorid", "Ganacsigaaga u hel shaqaale ku habboon.", "/jobs/new"],
  ["🎧", "Taageerada macaamiisha", "Gudbi su’aal, codsi ama cabasho.", "/support"],
  ["🛍️", "Suuqa adeegyada", "Soo bandhig ama hel adeegyo.", "/services"],
  ["🎟️", "Dhacdooyin", "Soo hel munaasabadaha iyo diiwaangelinta.", "/events"],
  ["🎓", "Tababar iyo koorsooyin", "Kobci aqoonta iyo xirfadaha.", "/courses"],
  ["🏢", "Diiwaanka ganacsiyada", "Raadi ganacsiyo la xaqiijiyey.", "/businesses"],
  ["📣", "Xayeysiin", "Suuqgee ganacsigaaga.", "/ads/new"],
  ["📅", "Ballamo", "Codso ama maamul ballamaha.", "/appointments/new"],
  ["📊", "Maamulka ganacsiga", "La soco hawlaha ganacsigaaga.", "/business/tasks/new"],
] as const;

export default function HomePage() {
  return <main>
    <header className="topbar"><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><nav><Link href="/jobs">Shaqooyin</Link><Link href="/businesses">Ganacsiyo</Link><Link href="/services">Adeegyo</Link><Link href="/events">Dhacdooyin</Link><Link href="/courses">Koorsooyin</Link><Link href="/support">Taageero</Link><Link href="/login">Gal</Link><Link href="/signup">Isdiiwaangeli</Link></nav></header>
    <section className="hero"><div className="eyebrow">MADAL ADEEGYO OO SOOMAALIYA U DHISAN</div><h1>Hal meel. <span>Toban adeeg.</span></h1><p>TAYO SUPPORT waxay isku xiraysaa shaqo-doonayaasha, ganacsiyada, adeeg-bixiyeyaasha iyo macaamiisha — hal madal oo fudud.</p><div className="actions"><Link className="button primary" href="/signup">Samee akoon bilaash ah</Link><Link className="button secondary" href="/jobs">Eeg shaqooyinka</Link></div><div className="hero-note">Af-Soomaali marka hore · Mobile-first · Soomaaliya iyo Bariga Afrika</div></section>
    <section className="section" id="services"><div className="section-heading"><div><div className="eyebrow">WAXA AAD KA HELAYSO</div><h2>Adeegyada TAYO</h2></div><p>Hal akoon oo aad adeegyada kala duwan uga bilaabi karto.</p></div><div className="service-grid">{services.map(([icon,title,detail,href])=><Link className="service-card" href={href} key={title}><div className="service-icon">{icon}</div><h3>{title} ↗</h3><p>{detail}</p></Link>)}</div></section>
    <section className="section tinted"><div className="section-heading"><div><div className="eyebrow">SI DEGDEG AH U BILOW</div><h2>Maxaad maanta u baahan tahay?</h2></div></div><div className="highlight-grid"><Link className="highlight-card" href="/jobs"><h3>Shaqooyin ↗</h3><p>Baadh shaqooyinka la ansixiyey ama gudbi fursad shaqo.</p></Link><Link className="highlight-card" href="/businesses"><h3>Ganacsiyo ↗</h3><p>Hel ganacsiyo la xaqiijiyey ama diiwaangeli kaaga.</p></Link><Link className="highlight-card" href="/support"><h3>Taageero ↗</h3><p>La xiriir kooxda TAYO adigoo isticmaalaya akoonkaaga.</p></Link></div></section>
    <section className="section split"><div><div className="eyebrow">GANACSIYO IYO SHAQO</div><h2>Ku biir bulshada TAYO.</h2><p>Samee akoon, diiwaangeli ganacsigaaga, soo gudbi shaqo, ama codso shaqo ku habboon.</p></div><div className="info-panel"><strong>Maamul adeegyadaada</strong><p>Dashboard-kaaga waxaad ka arki kartaa codsiyada, ganacsiyada iyo hawlaha aad ku leedahay TAYO.</p><div className="actions"><Link className="button primary" href="/dashboard">Fur Dashboard</Link><Link className="button secondary" href="/businesses/new">Diiwaangeli ganacsi</Link></div></div></section>
    <footer><Link className="brand" href="/">TAYO <span>SUPPORT</span></Link><p>© {new Date().getFullYear()} TAYO SUPPORT. Xuquuqdu way dhowran tahay.</p><small>Adeegyada lacag-bixinta leh lama hawlgelin ilaa hab lacag-bixin oo la xaqiijiyey lagu xiro.</small></footer>
  </main>;
}
