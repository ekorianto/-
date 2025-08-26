'use server';

import type { DashboardData } from '@/lib/types';
import { getGoogleSheetData } from '@/lib/google-sheets';

/**
 * Titik masuk utama untuk mengambil data dasbor.
 * Fungsi ini sekarang memanggil pembungkus Google Sheets.
 *
 * @returns {Promise<DashboardData>} Data yang telah diproses untuk ditampilkan di dasbor.
 */
export async function getDashboardData(): Promise<DashboardData> {
  // Panggil fungsi yang mengambil data dari Google Sheets.
  // Kode ini akan berfungsi setelah Anda mengkonfigurasi kredensial.
  const rawData = await getGoogleSheetData();

  // Jika data tidak dapat diambil (misalnya, kredensial salah),
  // kita kembalikan struktur data kosong untuk mencegah error di UI.
  if (!rawData || rawData.length === 0) {
    console.error("Tidak ada data yang diterima dari Google Sheets.");
    return {
      kpi: { lasting: 0, puPouring: 0, packing: 0 },
      inProgress: { lasting: [], puPouring: [], packing: [] },
      queue: { lasting: [], puPouring: [], packing: [] },
      downtime: { total: 0, labels: [], data: [] },
    };
  }

  // Bagian ini memproses data mentah dari spreadsheet menjadi format yang dibutuhkan oleh dasbor.
  const headers = rawData[0];
  const rows = rawData.slice(1);

  const colIndex: { [key: string]: number } = {};
  headers.forEach((h, i) => {
    colIndex[h.trim()] = i;
  });

  const inProgress: DashboardData['inProgress'] = { lasting: [], puPouring: [], packing: [] };
  const queue: DashboardData['queue'] = { lasting: [], puPouring: [], packing: [] };
  const downtimeMap: { [key: string]: number } = {};
  
  const kpiData: DashboardData['kpi'] = { lasting: 0, puPouring: 0, packing: 0 };

  rows.forEach(row => {
    const line = row[colIndex['Line Produksi']]?.toString().trim();
    const spk = row[colIndex['SPK']];
    const article = row[colIndex['ARTICLE']];
    const deskripsi = row[colIndex['DESKRIPSI']];
    const qtySpk = parseInt(row[colIndex['Qty SPK']]) || 0;
    const downtime = parseFloat(row[colIndex['Waktu Downtime']]) || 0;
    const keterangan = row[colIndex['Keterangan']]?.toString().trim();
    const status = row[colIndex['Status SPK']]?.toString().trim();

    if (downtime > 0 && keterangan && keterangan !== '') {
      downtimeMap[keterangan] = (downtimeMap[keterangan] || 0) + downtime;
    }

    const item = { spk, article, deskripsi, qty: qtySpk };

    const isInProgress = status === 'In Proses';
    const isQueue = status === 'SPK Queue';

    if (line === 'Lasting') {
      if (isInProgress) {
        inProgress.lasting.push(item);
        kpiData.lasting += qtySpk;
      }
      if (isQueue) queue.lasting.push(item);
    } else if (line === 'Pu Puoring' || line === 'PU Pouring') {
      if (isInProgress) {
        inProgress.puPouring.push(item);
        kpiData.puPouring += qtySpk;
      }
      if (isQueue) queue.puPouring.push(item);
    } else if (line === 'Packing') {
      if (isInProgress) {
        inProgress.packing.push(item);
        kpiData.packing += qtySpk;
      }
      if (isQueue) queue.packing.push(item);
    }
  });

  const downtimeLabels = Object.keys(downtimeMap);
  const downtimeData = Object.values(downtimeMap);
  const downtimeTotal = downtimeData.reduce((sum, val) => sum + val, 0);

  return {
    kpi: kpiData,
    inProgress,
    queue,
    downtime: {
      total: downtimeTotal,
      labels: downtimeLabels,
      data: downtimeData,
    },
  };
}
