import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <section className="hero">
        <h1>Selamat Datang di Akbarous Game</h1>
        <p>
          Pusat rental PlayStation 3, PlayStation 4 Pro, dan PlayStation 5 terbaik dengan TV 4K HDR,
          stik original responsif, serta ratusan game terbaru siap main!
        </p>
        <Link to="/booking" className="btn">Booking Tempat / Bawa Pulang Sekarang</Link>
      </section>

      <h2>Kenapa Main di Akbarous Game?</h2>
      <div className="grid">
        <div className="card">
          <h3>Konsol Lengkap (PS3 - PS5)</h3>
          <p>Tersedia mulai dari PS3 CFW nostalgia, PS4 Slim/Pro, hingga PS5 Disc Edition generasi terbaru.</p>
        </div>
        <div className="card">
          <h3>Stik Ori & Terawat</h3>
          <p>DualShock & DualSense selalu dicek rutin. Anti drift, tombol empuk, dan nyaman untuk mabar.</p>
        </div>
        <div className="card">
          <h3>Bisa Main di Tempat / Take Away</h3>
          <p>Tersedia ruang reguler, ruang VIP ber-AC, serta layanan sewa harian dibawa pulang ke rumah.</p>
        </div>
      </div>
    </div>
  );
}
