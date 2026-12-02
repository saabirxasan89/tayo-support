const services = [
  ["💼", "Shaqo raadis", "Raadi fursado shaqo oo kugu habboon."],
  ["👥", "Shaqaale qorid", "Ganacsigaaga u hel shaqaale ku habboon."],
  ["🎧", "Taageerada macaamiisha", "Gudbi su’aal, codsi ama cabasho."],
  ["🛍️", "Suuqa adeegyada", "Soo bandhig ama hel adeegyo."],
  ["🎟️", "Dhacdooyin", "Soo hel munaasabadaha iyo diiwaangelinta."],
  ["🎓", "Tababar iyo koorsooyin", "Kobci aqoonta iyo xirfadaha."],
  ["🏢", "Diiwaanka ganacsiyada", "Raadi ganacsiyada iyo adeeg-bixiyeyaasha."],
  ["📣", "Xayeysiin", "Gaarsii adeeggaaga macaamiil cusub."],
  ["📅", "Ballamo", "Codso ama maamul ballamaha."],
  ["📊", "Maamulka ganacsiga", "La soco hawlaha ganacsigaaga."],
];

const highlights = [
  { title: "Shaqooyin", detail: "Fursado shaqo iyo shaqaale raadis", href: "#jobs" },
  { title: "Ganacsiyo", detail: "Hel adeeg-bixiyeyaal iyo shirkado", href: "#businesses" },
  { title: "Taageero", detail: "La xiriir kooxda adeegga macaamiisha", href: "#support" },
];

export default function HomePage() {
  return (
    <main>
      <header className="topbar"><a className="brand" href="#">TAYO <span>SUPPORT</span></a><nav><a href="#services">Adeegyada</a><a href="#jobs">Shaqooyin</a><a href="#businesses">Ganacsiyo</a><a href="#support">Taageero</a></nav></header>
      <section className="hero"><div className="eyebrow">MADAL ADEEGYO OO SOOMAALIYA U DHISAN</div><h1>Hal meel. <span>Toban adeeg.</span></h1><p>TAYO SUPPORT waxay isku xiraysaa shaqo-doonayaasha, ganacsiyada, adeeg-bixiyeyaasha iyo macaamiisha — hal madal oo fudud.</p><div className="actions"><a className="button primary" href="#services">Baadh adeegyada</a><a className="button secondary" href="#support">La xiriir TAYO</a></div><div className="hero-note">Af-Soomaali marka hore · Mobile-first · Soomaaliya iyo Bariga Afrika</div></section>
      <section className="section" id="services"><div className="section-heading"><div><div className="eyebrow">WAXA AAD KA HELAYSO</div><h2>Adeegyada TAYO</h2></div><p>Hal akoon iyo hal meel oo aad adeegyo kala duwan ka maamuli karto.</p></div><div className="service-grid">{services.map(([icon,title,detail])=><article className="service-card" key={title}><div className="service-icon">{icon}</div><h3>{title}</h3><p>{detail}</p></article>)}</div></section>
      <section className="section tinted"><div className="section-heading"><div><div className="eyebrow">SI DEGDEG AH U BILOW</div><h2>Maxaad maanta u baahan tahay?</h2></div></div><div className="highlight-grid">{highlights.map(item=><a className="highlight-card" href={item.href} key={item.title}><h3>{item.title} <span>↗</span></h3><p>{item.detail}</p></a>)}</div></section>
      <section className="section split" id="jobs"><div><div className="eyebrow">SHAQO IYO XIRFAD</div><h2>Shaqo raadso ama shaqaale qor.</h2><p>TAYO waxay u diyaarsan tahay inay isku xirto shaqo-doonayaasha iyo loo-shaqeeyayaasha. Qaybtani waxay u baahan tahay xog shaqo oo dhab ah ka hor furitaanka dadweynaha.</p></div><div className="info-panel"><strong>Shaqooyin & qorista shaqaalaha</strong><p>Liisaska shaqooyinka, codsiyada, CV-yada iyo maamulka shaqaaleysiinta waxaa lagu xiri doonaa backend-ka.</p></div></section>
      <section className="section split" id="businesses"><div><div className="eyebrow">GANACSIYO IYO ADEEGYO</div><h2>Ganacsigaaga hal meel ku muuji.</h2><p>Ganacsiyada la xaqiijiyey ayaa mustaqbalka samaysan kara bog, ku dari kara adeegyo, kana jawaabi kara codsiyada macaamiisha.</p></div><div className="info-panel"><strong>Diiwaanka ganacsiyada</strong><p>Ganacsi kasta wuxuu yeelan doonaa profile, qayb, goob, xiriir iyo xaalad xaqiijin.</p></div></section>
      <section className="section support-section" id="support"><div><div className="eyebrow">WAA KU CAWIN KARNA</div><h2>Taageero ma u baahan tahay?</h2><p>La xiriir kooxda TAYO SUPPORT. Foomka hadda waa muuqaal hordhac ah; weli ma kaydinayo ama ma dirayo xog.</p></div><div className="info-panel"><label htmlFor="support-email">Email-kaaga</label><input id="support-email" type="email" placeholder="name@example.com" disabled/><label htmlFor="support-message">Sideen kuu caawin karnaa?</label><textarea id="support-message" rows={3} placeholder="Qor fariintaada..." disabled/><button className="button primary" disabled>Taageerada backend-ka wali lama xirin</button></div></section>
      <footer><a className="brand" href="#">TAYO <span>SUPPORT</span></a><p>© {new Date().getFullYear()} TAYO SUPPORT. Xuquuqdu way dhowran tahay.</p><small>Hordhac MVP — xogta iyo adeegyada live-ka wali lama hawlgelin.</small></footer>
    </main>
  );
}
