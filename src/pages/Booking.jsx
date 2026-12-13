import { useState } from 'react';

export default function Booking() {
  const [form, setForm] = useState({
    nama: '',
    whatsapp: '',
    konsol: 'PS5',
    jenisSewa: 'Main di Tempat (Per Jam)',
    durasi: '2 Jam',
    tanggal: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1>Form Booking Akbarous Game</h1>
      <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
        Isi data di bawah untuk mengamankan unit PS3, PS4, atau PS5 pilihanmu.
      </p>

      {submitted ? (
        <div className="card" style={{ borderColor: '#34d399' }}>
          <h3>Booking Berhasil Dicatat!</h3>
          <p>Terima kasih, <strong>{form.nama}</strong>. Unit <strong>{form.konsol}</strong> ({form.jenisSewa} - {form.durasi}) telah dijadwalkan pada <strong>{form.tanggal}</strong>.</p>
          <button className="btn" style={{ marginTop: '1rem' }} onClick={() => setSubmitted(false)}>Buat Booking Baru</button>
        </div>
      ) : (
        <form className="card" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nama Lengkap</label>
            <input required type="text" placeholder="Contoh: Akbar" value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Nomor WhatsApp</label>
            <input required type="tel" placeholder="0812xxxxxxxx" value={form.whatsapp} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Pilih Konsol</label>
            <select value={form.konsol} onChange={(e) => setForm({ ...form, konsol: e.target.value })}>
              <option value="PS3">PlayStation 3</option>
              <option value="PS4">PlayStation 4 Pro</option>
              <option value="PS5">PlayStation 5 Disc Edition</option>
            </select>
          </div>
          <div className="form-group">
            <label>Jenis Sewa</label>
            <select value={form.jenisSewa} onChange={(e) => setForm({ ...form, jenisSewa: e.target.value })}>
              <option>Main di Tempat (Reguler)</option>
              <option>Main di Tempat (VIP Room)</option>
              <option>Bawa Pulang (Take Away 24 Jam)</option>
            </select>
          </div>
          <div className="form-group">
            <label>Durasi Sewa</label>
            <input required type="text" placeholder="Contoh: 3 Jam / 1 Hari" value={form.durasi} onChange={(e) => setForm({ ...form, durasi: e.target.value })} />
          </div>
          <div className="form-group">
            <label>Tanggal & Jam Main</label>
            <input required type="datetime-local" value={form.tanggal} onChange={(e) => setForm({ ...form, tanggal: e.target.value })} />
          </div>
          <button type="submit" className="btn" style={{ width: '100%' }}>Konfirmasi Booking</button>
        </form>
      )}
    </div>
  );
}
