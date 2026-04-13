import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BsModalRef } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-analisa-popup',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analisa-popup.component.html',
  styleUrls: ['./analisa-popup.component.scss']
})
export class AnalisaPopupComponent {
  constructor(public bsModalRef: BsModalRef) { }

  analisaList = [
    {
      title: 'Character',
      points: [
        { text: 'Riwayat kredit di SLIK OJK bersih, pernah kredit motor & lunas tepat waktu.' },
        { text: 'Tidak ada catatan keterlambatan pembayaran.' },
        { text: 'Penilaian: Layak, karakter finansial bertanggung jawab.', highlight: true }
      ]
    },
    {
      title: 'Capacity',
      points: [
        { text: 'Penghasilan usaha: Rp 40 juta/bulan' },
        { text: 'Pengeluaran pribadi: Rp 15 juta' },
        { text: 'Sisa penghasilan bersih: Rp 25 juta' },
        { text: 'Rasio cicilan terhadap penghasilan ± 23% — Masih aman (<30%)' },
        { text: 'Penilaian: Layak, mampu mencicil secara rutin.', highlight: true }
      ]
    },
    {
      title: 'Capital',
      points: [
        { text: 'Tabungan bisnis: Rp 50 juta' },
        { text: 'Investasi pribadi: Ruko kecil & tanah kavling' },
        { text: 'Menyediakan DP 25% tanpa pinjaman' },
        { text: 'Penilaian: Layak, punya cadangan keuangan.', highlight: true }
      ]
    },
    {
      title: 'Collateral',
      points: [
        { text: 'Objek pembiayaan adalah mobil baru (fortuner) — Nilai jaminan cukup tinggi & stabil.' },
        { text: 'Resale value baik, suku cadang mudah, permintaan tinggi.' },
        { text: 'Penilaian: Layak, jaminan sesuai risiko.', highlight: true }
      ]
    },
    {
      title: 'Condition',
      points: [
        { text: 'Bisnis kuliner (pisang goreng) stabil, meningkat pasca-pandemi.' },
        { text: 'Lokasi di kota besar, memudahkan pelanggan & akses layanan.' },
        { text: 'Tidak ada kondisi eksternal yang berisiko tinggi.' },
        { text: 'Penilaian: Layak, kondisi eksternal mendukung.', highlight: true }
      ]
    }
  ];

  close(): void {
    this.bsModalRef.hide();
  }
}
