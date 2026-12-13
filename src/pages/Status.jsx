export default function Status() {
  const units = [
    { id: 'TV 01 - PS5 VIP', status: 'Tersedia', sisaWaktu: '-' },
    { id: 'TV 02 - PS5 Reguler', status: 'Sedang Dipakai', sisaWaktu: '45 Menit lagi' },
    { id: 'TV 03 - PS4 Pro', status: 'Tersedia', sisaWaktu: '-' },
    { id: 'TV 04 - PS4 Slim', status: 'Tersedia', sisaWaktu: '-' },
    { id: 'TV 05 - PS3 Slim', status: 'Sedang Dipakai', sisaWaktu: '1 Jam 20 Menit lagi' },
    { id: 'Unit Take Away PS5 #1', status: 'Tersedia', sisaWaktu: '-' },
  ];

  return (
    <div>
      <h1>Status Ketersediaan Unit</h1>
      <p style={{ color: '#94a3b8' }}>Pantau unit yang kosong sebelum datang ke Akbarous Game.</p>
      <div className="grid">
        {units.map((u, idx) => (
          <div className="card" key={idx}>
            <span className={`badge ${u.status === 'Tersedia' ? 'badge-ready' : 'badge-busy'}`}>
              {u.status}
            </span>
            <h3>{u.id}</h3>
            <p style={{ color: '#94a3b8' }}>Estimasi kosong: {u.sisaWaktu}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
