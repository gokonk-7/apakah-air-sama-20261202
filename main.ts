import { mkdirSync, writeFileSync } from "node:fs";

// Satu baris jawaban: apakah semua air sama, dan kenapa.
// Sudut yang diambil: paradoks harga — air yang sama jadi mahal
// begitu ada yang berani menagih langit. "Tapi" dipilih menggantikan
// "melainkan" supaya pukulannya lebih pendek dan lebih jenaka.
const line =
  "Tidak sama: air hujan gratis, air botol sepuluh ribu — yang dijual bukan airnya, tapi keberanian menagih langit.";

// Penjaga gerbang: baris harus 1–140 karakter, satu baris, tanpa newline.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry tidak valid: ${line.length} karakter`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
