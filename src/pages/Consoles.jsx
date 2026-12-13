import { Link } from 'react-router-dom';

export default function Consoles() {
  const consoles = [
    {
      name: 'PlayStation 3 Slim / Super Slim',
      price: 'Rp 5.000 / Jam | Rp 60.000 / 24 Jam',
      specs: '2 Stik Wireless, TV LED 32", Full Game Bola & Petualangan (PES Patch Terbaru, GTA V, Naruto).',
    },
    {
      name: 'PlayStation 4 Slim & Pro',
      price: 'Rp 8.000 / Jam | Rp 110.000 / 24 Jam',
      specs: '2 Stik DualShock 4 Ori, TV 43" Full HD / 4K, EA FC 26, eFootball, Tekken 7, God of War.',
    },
    {
      name: 'PlayStation 5 Standard (Disc Edition)',
      price: 'Rp 15.000 / Jam | Rp 200.000 / 24 Jam',
      specs: '2 Stik DualSense Haptic, Smart TV 50" 4K 120Hz, EA FC 26, Spider-Man 2, Tekken 8, GTA V Next-Gen.',
    },
  ];

  return (
    <div>
      <h1>Pilihan Konsol PlayStation</h1>
      <p style={{ color: '#94a3b8' }}>Pilih generasi PlayStation sesuai selera dan budget mabar Anda.</p>
      <div className="grid">
        {consoles.map((item, idx) => (
          <div className="card" key={idx}>
            <h3>{item.name}</h3>
            <p style={{ fontWeight: 'bold', margin: '0.5rem 0', color: '#38bdf8' }}>{item.price}</p>
            <p style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>{item.specs}</p>
            <Link to="/booking" className="btn">Sewa Unit Ini</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
