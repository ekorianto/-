// Ini adalah file baru untuk mengisolasi logika koneksi ke Google Sheets.
// 'use server' menandakan bahwa kode ini hanya akan berjalan di server.
'use server';

import { google } from 'googleapis';

// ID spreadsheet Anda. Ganti dengan ID yang benar.
// Anda bisa mendapatkannya dari URL spreadsheet:
// https://docs.google.com/spreadsheets/d/THIS_IS_THE_ID/edit
const SPREADSHEET_ID = process.env.GOOGLE_SHEET_ID;

// Nama sheet di dalam spreadsheet Anda yang berisi data.
const SHEET_NAME = 'dataset_produksi';

/**
 * Fungsi ini akan mengotentikasi dan mengambil data dari Google Sheet yang ditentukan.
 * @returns {Promise<any[][] | null>} Sebuah promise yang menghasilkan array 2D dari data sheet, atau null jika terjadi error.
 */
export async function getGoogleSheetData(): Promise<any[][] | null> {
  try {
    // Kredensial diambil dari environment variables.
    // Pastikan variabel-variabel ini sudah Anda set di file .env.
    const credentials = {
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'), // Mengganti karakter newline
    };

    // Jika kredensial tidak lengkap, hentikan proses.
    if (!credentials.client_email || !credentials.private_key || !SPREADSHEET_ID) {
      console.error("Kredensial Google Sheets atau Spreadsheet ID tidak lengkap. Pastikan .env sudah diatur.");
      // Mengembalikan data mock jika kredensial tidak ada,
      // agar aplikasi tetap bisa berjalan untuk pratinjau.
      return getMockData();
    }

    // Buat klien otentikasi menggunakan kredensial.
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'], // Hanya izin baca
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // Panggil API untuk mendapatkan data dari rentang yang ditentukan.
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: SPREADSHEET_ID,
      range: `${SHEET_NAME}!A:Z`, // Ambil semua data dari kolom A sampai Z
    });

    return response.data.values || null;

  } catch (error) {
    console.error('Gagal mengambil data dari Google Sheets:', error);
    // Jika terjadi error (misal: API tidak aktif, sheet tidak di-share), kembalikan null.
    return null;
  }
}

/**
 * Menyediakan data contoh jika koneksi ke Google Sheets gagal atau belum dikonfigurasi.
 * Ini memastikan aplikasi tidak crash dan tetap bisa menampilkan UI.
 */
function getMockData(): any[][] {
  console.log("Menggunakan mock data karena kredensial tidak ditemukan.");
  return [
    ['Line Produksi', 'SPK', 'ARTICLE', 'DESKRIPSI', 'Qty SPK', 'Output Aktual', 'Waktu Downtime', 'Keterangan', 'Status SPK'],
    ['Lasting', 'SPK-001', 'Art-A', 'Safety Shoes Model A', '50', '20', '0', '', 'In Proses'],
    ['Lasting', 'SPK-003', 'Art-C', 'Boot High-Ankle', '75', '70', '0', '', 'In Proses'],
    ['PU Pouring', 'SPK-002', 'Art-B', 'Safety Shoes Model B', '98', '50', '60', 'Machine A Maintenance', 'In Proses'],
    ['Packing', 'SPK-004', 'Art-D', 'Executive Safety Loafers', '110', '10', '0', '', 'In Proses'],
    ['Lasting', 'SPK-006', 'Art-F', 'Sports Safety Sneaker', '200', '0', '0', '', 'SPK Queue'],
    ['PU Pouring', 'SPK-008', 'Art-H', 'Lightweight Safety Sandal', '120', '0', '25', 'Material Shortage', 'SPK Queue'],
    ['Packing', 'SPK-009', 'Art-I', 'Waterproof Work Boot', '80', '0', '0', '', 'SPK Queue'],
  ];
}
