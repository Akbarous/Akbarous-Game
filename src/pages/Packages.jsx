import { Link } from 'react-router-dom';

export default function Packages() {
  const packages = [
    { name: 'Paket Pelajar (3 Jam)', detail: 'PS3: Rp 12.000 | PS4: Rp 20.000 | PS5: Rp 40.000', note: 'Berlaku Senin - Jumat (10.00 - 17.00)' },
    { name: 'Paket Begadang (22.00 - 06.00)', detail: 'PS3: Rp 25.000 | PS4: Rp 45.000 | PS5: Rp 85.000', note: 'Free 1 Es Teh / Kopi Hitam' },
    { name: 'Paket VIP Room (3 Jam)', detail: 'PS5 + TV 55" 4K + Sofa Bed + AC Dingin: Rp 60.000', note: 'Maksimal 4 orang dalam ruangan' },
    { name: 'Paket Take Away Weekend', detail: 'Sewa 2 Hari Gratis 1 Hari (Khusus PS4 & PS5)', note: 'Wajib meninggalkan KTP/SIM asli' },
  ];

  return (
    <div>
      <h1>Paket Hemat & Promo Mabar</h1>
      <div className="grid">
        {packages.map((pkg, idx) => (
          <div className="card" key={idx}>
            <h3>{pkg.name}</h3>
            <p style={{ margin: '0.8rem 0', fontWeight: 'bold' }}>{pkg.detail}</p>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1rem' }}>*{pkg.note}</p>
            <Link to="/booking" className="btn">Pilih Paket</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
