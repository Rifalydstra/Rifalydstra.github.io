// Ubah ke false untuk menyembunyikan tahun lahir di seluruh halaman.
const TAMPILKAN_TAHUN = true;

// Format siswa: [nama, 'L' atau 'P', 'tanggal-bulan-tahun'].
// Tahun boleh dikosongkan ('13-09'), begitu juga seluruh tanggal ('').
const KELAS = [
  {
    singkat: 'RPL 1',
    nama: 'Rekayasa Perangkat Lunak 1',
    siswa: [
      ['Ajid Sunarya', 'L', '27-12-2003'],
      ['Ali Abdullah Shaleh', 'L', '10-04-2004'],
      ['Andi Supyandi', 'L', '29-11-2005'],
      ['Ari Muhammad', 'L', '06-05-2004'],
      ['Asti Rahmawati', 'P', '23-04-2005'],
      ['Ayu Nurul Hizati Muzizat', 'P', '24-10-2005'],
      ['Bagas Andriana', 'L', '02-06-2005'],
      ['Desvita Maharani', 'P', '26-12-2004'],
      ['Fajarulloh', 'L', '10-01-2004'],
      ['Hamdan Nurpadil', 'L', '18-03-2003'],
      ['Hasan Basri', 'L', '06-07-2004'],
      ['Herniawati', 'P', '07-07-2004'],
      ['Leni Yuliani', 'P', '13-09-2004'],
      ['Lili Elita', 'P', '02-05-2005'],
      ['M Arsyad Arisandi', 'L', '22-11-2004'],
      ['M. Fauzan', 'L', '23-12-2004'],
      ['M. Rifki', 'L', '23-08-2004'],
      ['M. Rizki Yolanda S', 'L', '02-10-2004'],
      ['Muhamad Guntur', 'L', '09-04-2005'],
      ['Piki', 'L', '29-09-2004'],
      ['Rendiansyah', 'L', '03-05-2005'],
      ['Rida Ayuni', 'P', '03-06-2004'],
      ['Ridho Nur Sifar', 'L', '26-03-2005'],
      ['Rijki Nopian', 'L', '14-11-2004'],
      ['Sigit Pratama', 'L', '06-08-2004'],
      ['Siti Alia Fitri', 'P', '30-10-2004'],
      ['Syaira Ramadhani', 'P', '12-11-2004'],
    ],
  },
  {
    singkat: 'RPL 2',
    nama: 'Rekayasa Perangkat Lunak 2',
    siswa: [
      ['Agus Solah Ibrahim', 'L', '15-08-2004'],
      ['Ali Rahardian', 'L', '11-08-2004'],
      ['Angga Eryandi', 'L', '16-09-2005'],
      ['Asri Rahayuni', 'P', '03-06-2004'],
      ['Cahya Ramadhan', 'L', '26-10-2004'],
      ['Dede Ramadan', 'L', '01-11-2004'],
      ['Deri Ramdani', 'L', '12-11-2004'],
      ['Dhika Aditiya Agisna', 'L', '15-04-2006'],
      ['Diki Permana', 'L', '14-05-2005'],
      ['Dimas Julian', 'L', '22-07-2005'],
      ['Dimas Ramadan', 'L', '29-10-2004'],
      ['Egi Siswanto', 'L', '20-07-2004'],
      ['Erin Septiani', 'P', '25-09-2004'],
      ['Fajri Alamsyah', 'L', '19-11-2005'],
      ['Febriani', 'P', '21-02-2005'],
      ['Galuh Gilar Hikayat', 'L', '06-07-2004'],
      ['Gunawan', 'L', '11-06-2004'],
      ['Ilfan Maulana Yusuf', 'L', '19-02-2005'],
      ['Indah', 'P', '17-07-2005'],
      ['Irwan Saputra', 'L', '01-10-2004'],
      ['M.Rifal Yudistira', 'L', '12-04-2005'],
      ['Muazia Warrahman', 'L', '02-04-2004'],
      ['Muhamad Aldiansyah', 'L', '04-06-2004'],
      ['Muhammad Maulana Sidik', 'L', '01-11-2004'],
      ['Muhammad Rendy Agustian', 'L', '17-08-2004'],
      ['Muhammad Rezal Nelan Samudra', 'L', '06-04-2005'],
      ['Nurgina', 'P', '04-05-2005'],
      ['Nurul Hasanah', 'P', '12-10-2005'],
      ['Rehan', 'L', '29-04-2005'],
      ['Restu Saputra', 'L', '30-03-2004'],
      ['Rifal Ramadhan', 'L', '05-06-2005'],
      ['Rizki Afriza', 'P', '18-04-2005'],
      ['Surya Bimantara', 'L', '07-04-2005'],
      ['Yesi Susilawati', 'P', '13-02-2004'],
    ],
  },
  {
    singkat: 'PKM 1',
    nama: 'Perbankan Keuangan Mikro 1',
    siswa: [
      ['Adam Desta', 'L', '30-04-2004'],
      ['Aisyah Aulia', 'P', '29-05-2005'],
      ['Alya Revalina Shandi', 'P', '08-07-2005'],
      ['Anita', 'P', '09-08-2004'],
      ['Budiman Setiansah', 'L', '16-11-2003'],
      ['Dicky Eky Dwi S', 'L', '03-03-2004'],
      ['Eka Firmansyah', 'L', '25-11-2004'],
      ['Eneng Aulia', 'P', '19-09-2004'],
      ['Ilham Maulana', 'L', '12-02-2005'],
      ['Juli Andi Rikaya', 'L', '10-01-2004'],
      ['Linda', 'P', '05-06-2005'],
      ['Muhamad Najiallah', 'L', '01-04-2004'],
      ['Neng Hera Susanti', 'P', '07-12-2004'],
      ['Neng Lilis', 'P', '07-10-2004'],
      ['Rahma Novianti', 'P', '10-11-2003'],
      ['Ripal Adrian', 'L', '05-06-2005'],
      ['Rizki Maulana', 'L', '09-09-2006'],
      ['Rossa Ariyanti', 'P', '08-05-2005'],
      ['Sindi Rahayu', 'P', '15-10-2003'],
      ['Siti Nabila', 'P', '03-05-2004'],
      ['Sofia Astuti', 'P', '20-08-2005'],
      ['Sri Lustira', 'P', '27-06-2004'],
      ['Susnita Anggraeni', 'P', '10-10-2005'],
      ['Syifa Afrizal', 'L', '11-04-2005'],
      ['Viona', 'P', '18-08-2005'],
      ['Widia', 'P', '04-05-2003'],
      ['Widiya Afsyarani', 'P', '07-05-2005'],
      ['Yesa Wulandari', 'P', '27-01-2005'],
      ['Yoga', 'L', '23-11-2003'],
    ],
  },
  {
    singkat: 'PKM 2',
    nama: 'Perbankan Keuangan Mikro 2',
    siswa: [
      ['Alya Sabilah', 'P', ''],
      ['Arifin', 'L', '30-10-2003'],
      ['Cecep Muhamad', 'L', '10-04-2004'],
      ['Cevi Anugrah', 'L', '11-10-2004'],
      ['Disyvi Auliani', 'P', '12-09-2005'],
      ['Fani Firliani Futri', 'P', '03-09-2004'],
      ['Kristina', 'P', '23-03-2004'],
      ['Mariska', 'P', '29-09-2004'],
      ['Muchlis Irawan', 'L', '05-05-2005'],
      ['Muhammad Yusuf', 'L', ''],
      ['Muti Indriani', 'P', '28-12-2004'],
      ['Nawal Octavia', 'P', '15-10-2004'],
      ['Pania Sri Lestari', 'P', '01-02-2005'],
      ['Riki Risyandi', 'L', '13-06-2005'],
      ['Risman Maulana', 'L', '06-10'],
      ['Sayid Padil Abrosul', 'L', '04-02-2005'],
      ['Siti Aisyah', 'P', '26-12-2004'],
      ['Siti Ajahra', 'P', '30-07-2005'],
      ['Siti Maesaroh', 'P', '30-01-2005'],
      ['Siti Sopiah', 'P', '21-06-2004'],
      ['Sutami', 'P', '09-10-2004'],
      ['Syahla Awaliah Ramdani', 'P', '15-10-2004'],
      ['Tantri Nurani', 'P', '17-05-2004'],
      ['Tria Nurfauziah', 'P', '17-07-2005'],
      ['Winda Widiya', 'P', '18-08-2004'],
    ],
  },
];

const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const KULIT = ['#e3ab80', '#c98a5e', '#f0c29b'];

const alumni = KELAS.flatMap((kelas, k) =>
  kelas.siswa.map(([nama, gender, lahir], i) => {
    const [tgl, bln, thn] = lahir.split('-').map(Number);
    return { nama, k, no: i + 1, gender: gender === 'L' ? 'Laki-laki' : 'Perempuan', tgl, bln, thn };
  })
);

const el = (id) => document.getElementById(id);
const foto = el('foto');
const barisan = el('barisan');
const label = el('label');
const alat = el('alat');
const cari = el('cari');
const urutan = el('urutan');

/* ---------- Salam dan ulang tahun terdekat ---------- */
const kini = new Date();
const jam = kini.getHours();
el('salam').textContent = `Selamat ${jam < 11 ? 'pagi' : jam < 15 ? 'siang' : jam < 18 ? 'sore' : 'malam'}`;
el('total').textContent = alumni.length;

function ulangTahunTerdekat() {
  const hariIni = new Date(kini.getFullYear(), kini.getMonth(), kini.getDate());
  const berikutnya = ({ bln, tgl }) => {
    const hari = new Date(kini.getFullYear(), bln - 1, tgl);
    if (hari < hariIni) hari.setFullYear(hari.getFullYear() + 1);
    return hari.getTime();
  };
  const punyaTanggal = alumni.filter((a) => a.tgl);
  const terdekat = Math.min(...punyaTanggal.map(berikutnya));
  const orang = punyaTanggal.filter((a) => berikutnya(a) === terdekat);
  const nama = new Intl.ListFormat('id').format(orang.map((a) => a.nama));
  return terdekat === hariIni.getTime()
    ? `Hari ini ulang tahun ${nama}!`
    : `Ulang tahun terdekat: ${nama}, ${orang[0].tgl}\u00a0${BULAN[orang[0].bln - 1]}`;
}
el('ultah').textContent = ulangTahunTerdekat();

/* ---------- Foto angkatan ---------- */
let figur = [];
let perKelas = 0;
let aktif = null;

const bentuk = (a) => (a.gender === 'Perempuan' ? 'perempuan' : 'laki');

// Layar lebar: satu baris per kelas. Layar sempit: dua baris per kelas.
function gambarFoto() {
  const jumlahBaris = foto.clientWidth >= 640 ? 1 : 2;
  if (jumlahBaris === perKelas) return;
  perKelas = jumlahBaris;

  const baris = KELAS.flatMap((_, k) => {
    const isi = alumni.filter((a) => a.k === k);
    const potong = Math.ceil(isi.length / perKelas);
    return Array.from({ length: perKelas }, (_, b) => isi.slice(b * potong, (b + 1) * potong));
  });
  // Kelas terbesar berdiri paling depan.
  const besar = (b) => KELAS[b[0].k].siswa.length;
  baris.sort((a, b) => besar(a) - besar(b) || a.length - b.length);
  const jarak = 22;
  const turun = 27;
  const lebar = (Math.max(...baris.map((b) => b.length)) + 1) * jarak;

  barisan.setAttribute('viewBox', `0 0 ${lebar} ${(baris.length - 1) * turun + 42}`);
  barisan.innerHTML = baris.map((isi, i) => {
    // Geser setengah langkah agar tiap orang berdiri di sela baris depannya.
    const geser = (isi.length + i) % 2 ? jarak / 4 : -jarak / 4;
    const awal = (lebar - isi.length * jarak) / 2 + geser - 4;
    const orang = isi.map((a, n) => {
      const id = alumni.indexOf(a);
      return `<use class="orang" href="#${bentuk(a)}" data-id="${id}" x="${awal + n * jarak}" y="${i * turun}" width="30" height="46" style="--kulit:${KULIT[(id * 7) % 5 % 3]}"/>`;
    });
    return `<g class="baris k${isi[0].k}" style="--i:${i}">${orang.join('')}</g>`;
  }).join('');

  figur = [];
  barisan.querySelectorAll('.orang').forEach((f) => { figur[f.dataset.id] = f; });
  sorot(null);
  tandaiFoto();
}

function sorot(f) {
  if (f === aktif) return;
  aktif?.classList.remove('aktif');
  aktif = f;
  label.hidden = !f;
  if (!f) return;

  f.classList.add('aktif');
  const a = alumni[f.dataset.id];
  const nama = document.createElement('b');
  nama.textContent = a.nama;
  label.replaceChildren(nama, KELAS[a.k].nama);

  // Posisi dihitung dari koordinat SVG agar tidak terpengaruh animasi.
  const skala = foto.clientWidth / barisan.viewBox.baseVal.width;
  const tengah = (f.x.baseVal.value + 15) * skala;
  const x = Math.max(0, Math.min(tengah - label.offsetWidth / 2, foto.clientWidth - label.offsetWidth));
  const y = (f.y.baseVal.value - 13) * skala - label.offsetHeight - 4;
  label.style.transform = `translate(${x}px, ${y}px)`;
}

const pilihOrang = (e) => {
  const f = document.elementFromPoint(e.clientX, e.clientY)?.closest('.orang');
  if (f) sorot(f);
};
barisan.addEventListener('pointerdown', pilihOrang);
barisan.addEventListener('pointermove', pilihOrang);
barisan.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') sorot(null); });
document.addEventListener('pointerdown', (e) => { if (!barisan.contains(e.target)) sorot(null); });

/* ---------- Daftar ---------- */
let cocok = alumni;
let perBulan = false;

function tandaiFoto() {
  const semua = cocok.length === alumni.length;
  const terpilih = new Set(cocok);
  alumni.forEach((a, i) => {
    figur[i].classList.toggle('cocok', !semua && terpilih.has(a));
    figur[i].classList.toggle('samar', !terpilih.has(a));
  });
}

function tanggal({ tgl, bln, thn }) {
  if (!tgl) return 'tanggal lahir belum diisi';
  const tahun = TAMPILKAN_TAHUN && thn ? ` ${thn}` : '';
  return `${tgl} ${BULAN[bln - 1]}${tahun}`;
}

function tebalkan(nama, kata) {
  const i = kata ? nama.toLowerCase().indexOf(kata) : -1;
  if (i < 0) return nama;
  const akhir = i + kata.length;
  return `${nama.slice(0, i)}<mark>${nama.slice(i, akhir)}</mark>${nama.slice(akhir)}`;
}

function buatGrup() {
  if (!perBulan) {
    return KELAS.map(({ nama }, k) => ({
      judul: nama,
      ikon: `<svg class="k${k}" viewBox="0 0 52 46" aria-hidden="true"><use href="#laki" width="30" height="46"/><use href="#perempuan" x="22" width="30" height="46"/></svg>`,
      isi: cocok.filter((a) => a.k === k),
    }));
  }
  return [...BULAN, 'Belum diisi'].map((judul, i) => ({
    judul,
    ikon: '',
    isi: cocok.filter((a) => (a.bln || 13) === i + 1).sort((a, b) => a.tgl - b.tgl),
  }));
}

function tampilkan() {
  sorot(null);
  const kata = cari.value.trim().toLowerCase();
  const kelas = alat.elements.kelas.value;
  cocok = alumni.filter((a) => (kelas === '' || a.k === Number(kelas)) && a.nama.toLowerCase().includes(kata));

  el('jumlah').textContent = `${cocok.length} alumni`;
  el('hasil').innerHTML = buatGrup().filter((g) => g.isi.length).map(({ judul, ikon, isi }) => `
    <section class="grup kaca">
      <h2>${ikon}<span>${judul}<small>${isi.length} orang</small></span></h2>
      <ol>${isi.map((a) => `
        <li>
          <span class="no">${perBulan ? a.tgl || '' : a.no}</span>
          <span class="nama">${tebalkan(a.nama, kata)}</span>
          <span class="rinci">${a.gender}, ${tanggal(a)}${perBulan ? `, ${KELAS[a.k].singkat}` : ''}</span>
        </li>`).join('')}
      </ol>
    </section>`).join('')
    || '<p class="kosong kaca">Tidak ada nama yang cocok. Periksa ejaannya, atau pilih “Semua” untuk mencari di semua kelas.</p>';
  tandaiFoto();
}

// Perbarui daftar, lalu kembali ke awal hasil bila pengguna sudah menggulir jauh.
function perbarui() {
  tampilkan();
  const awal = el('daftar').offsetTop;
  if (window.scrollY > awal) window.scrollTo(0, awal);
}
const perbaruiHalus = () => (document.startViewTransition ? document.startViewTransition(perbarui) : perbarui());

/* ---------- Mulai ---------- */
el('pilihan-kelas').insertAdjacentHTML('beforeend', ['Semua', ...KELAS.map((k) => k.singkat)].map((teks, i) => `
  <label><input type="radio" name="kelas" value="${i ? i - 1 : ''}"${i ? '' : ' checked'}><span>${teks}</span></label>`).join(''));

cari.addEventListener('input', perbarui);
el('pilihan-kelas').addEventListener('change', perbaruiHalus);
alat.addEventListener('submit', (e) => { e.preventDefault(); cari.blur(); });
urutan.addEventListener('click', () => {
  perBulan = !perBulan;
  urutan.textContent = perBulan ? 'Lihat per kelas' : 'Lihat per bulan lahir';
  perbaruiHalus();
});

gambarFoto();
tampilkan();
new ResizeObserver(() => { sorot(null); gambarFoto(); }).observe(foto);
