export default function About() {
  return (
    <div>
      <h1>Tentang Akbarous Game & Aturan Rental</h1>
      <div className="card" style={{ marginTop: '1.5rem' }}>
        <h3>Profil Akbarous Game</h3>
        <p style={{ marginBottom: '1.5rem' }}>
          Akbarous Game hadir sebagai tempat nongkrong dan gaming arena yang nyaman bagi para pecinta PlayStation.
          Kami menyediakan pengalaman bermain terbaik mulai dari generasi PS3, PS4, hingga PS5 dengan fasilitas
          Wi-Fi kencang, area bersih, dan kantin makanan ringan.
        </p>

        <h3>Syarat & Ketentuan Sewa</h3>
        <ul style={{ paddingLeft: '1.2rem', color: '#cbd5e1', display: 'grid', gap: '0.5rem' }}>
          <li>Dilarang membanting atau melempar stik saat kalah main (terutama saat main EA FC / PES).</li>
          <li>Untuk sewa bawa pulang (Take Away), wajib menyerahkan identitas asli (KTP/SIM/Kartu Pelajar) yang masih berlaku.</li>
          <li>Kerusakan akibat kelalaian penyewa (terkena air, terjatuh) menjadi tanggung jawab penyewa.</li>
          <li>Keterlambatan pengembalian unit Take Away dikenakan denda sesuai tarif per jam.</li>
        </ul>
      </div>
    </div>
  );
}
