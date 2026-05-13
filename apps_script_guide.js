/**
 * PANDUAN INTEGRASI GOOGLE SHEETS SEBAGAI API (JSON)
 * 
 * 1. Buka Google Sheets baru.
 * 2. Buat tabel dengan struktur berikut di Baris 1:
 *    A1: No
 *    B1: Nama Siswa
 *    C1: Jabatan
 *    D1: Keahlian Khusus
 *    E1: Foto (Isi dengan URL foto, atau ID gambar dari Google Drive jika sudah diatur aksesnya ke publik)
 * 
 * 3. Isi beberapa data di bawahnya.
 * 4. Klik menu Extensions (Ekstensi) > Apps Script.
 * 5. Hapus semua kode di sana, lalu paste kode di bawah ini:
 */

function doGet() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = sheet.getDataRange().getValues();
  
  if (data.length <= 1) {
    return ContentService.createTextOutput(JSON.stringify({ "status": "empty", "data": [] }))
      .setMimeType(ContentService.MimeType.JSON);
  }

  const headers = data[0];
  const result = [];

  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    let obj = {};
    for (let j = 0; j < headers.length; j++) {
      obj[headers[j]] = row[j];
    }
    result.push(obj);
  }

  return ContentService.createTextOutput(JSON.stringify({ "status": "success", "data": result }))
    .setMimeType(ContentService.MimeType.JSON)
    .setHeader("Access-Control-Allow-Origin", "*"); // Penting untuk CORS
}

/**
 * LANGKAH DEPLOYMENT (PENTING):
 * 
 * 1. Di Apps Script, klik tombol "Deploy" (Terapkan) berwarna biru di kanan atas.
 * 2. Pilih "New deployment" (Deployment baru).
 * 3. Klik ikon roda gigi di sebelah "Select type" (Pilih jenis), centang "Web app" (Aplikasi web).
 * 4. Isi kolom "Description" (Deskripsi) bebas, misalnya "API Siswa v1".
 * 5. Di bagian "Execute as" (Jalankan sebagai), pilih "Me" (Saya / email Anda).
 * 6. Di bagian "Who has access" (Siapa yang memiliki akses), PILIH "Anyone" (Siapa saja). Ini wajib agar web bisa membaca.
 * 7. Klik "Deploy" (Terapkan).
 * 8. Berikan izin otorisasi jika diminta (Review Permissions -> Pilih akun -> Advanced -> Go to script).
 * 9. Salin "Web app URL" (URL Aplikasi web) yang dihasilkan.
 * 
 * LANGKAH TERAKHIR:
 * - Buka file `app.js` di proyek web ini.
 * - Cari baris: `const API_URL = null;`
 * - Ganti `null` dengan URL yang Anda salin, contoh:
 *   `const API_URL = "https://script.google.com/macros/s/AKfyc.../exec";`
 */
