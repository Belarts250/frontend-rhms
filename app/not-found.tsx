import Link from "next/link";
import Image from "next/image";

export default function NotFound() {
  return <main className="not-found-page"><div className="not-found-shell">
    <header className="not-found-brand"><span className="not-found-brand-mark"><Image src="/image.png?v=20261020" alt="RCA logo" width={32} height={32} /></span><span><strong>RCA Innovate</strong><small>RCAHMIS</small></span></header>
    <section className="not-found-card" aria-labelledby="not-found-title">
      <div className="not-found-copy"><h1 id="not-found-title">404</h1><p>Sorry, the page you are looking for could not be found.</p><div className="not-found-actions"><Link href="/" className="not-found-home">Return to portal</Link></div></div>
      <div className="not-found-art" aria-hidden="true"><svg className="rabbit-art" viewBox="0 0 260 240"><ellipse cx="92" cy="64" rx="22" ry="68" transform="rotate(-25 92 64)" fill="white" stroke="#091d3d" strokeWidth="6"/><ellipse cx="167" cy="61" rx="22" ry="68" transform="rotate(25 167 61)" fill="white" stroke="#091d3d" strokeWidth="6"/><ellipse cx="92" cy="64" rx="10" ry="49" transform="rotate(-25 92 64)" fill="#b7cce7"/><ellipse cx="167" cy="61" rx="10" ry="49" transform="rotate(25 167 61)" fill="#b7cce7"/><ellipse cx="130" cy="150" rx="87" ry="76" fill="white" stroke="#091d3d" strokeWidth="6"/><circle cx="99" cy="138" r="9" fill="#091d3d"/><circle cx="160" cy="138" r="9" fill="#091d3d"/><ellipse cx="130" cy="160" rx="7" ry="5" fill="#091d3d"/><path d="M130 165 Q120 181 111 170 M130 165 Q140 181 149 170" fill="none" stroke="#091d3d" strokeWidth="4"/></svg></div>
    </section></div></main>;
}
