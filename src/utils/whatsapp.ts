/**
 * Helper untuk menyusun URL WhatsApp dengan enkripsi teks pesan
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const digits = phoneNumber.replace(/[^0-9]/g, '');
  const cleanNumber = digits.startsWith('0') ? `62${digits.slice(1)}` : digits;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Format teks estimasi untuk dikirim via WhatsApp
 */
export function formatEstimatorMessage(payload: {
  serviceType: string;
  propertyType: string;
  location: string;
  estimatedDepth: number;
  notes?: string;
}): string {
  return `*ESTIMASI & KONSULTASI - DEDI BOR*
---------------------------------------
Halo tim DEDI BOR, saya ingin konsultasi perkiraan kebutuhan & biaya:

• *Layanan:* ${payload.serviceType}
• *Tipe Bangunan:* ${payload.propertyType}
• *Lokasi Proyek:* ${payload.location}
• *Estimasi Kedalaman:* ${payload.estimatedDepth} Meter
• *Catatan / Kondisi Saat Ini:* ${payload.notes && payload.notes.trim() ? payload.notes : '-'}

Mohon informasi rekomendasi paket spesifikasi pipa, pompa, serta jadwal survei lokasi. Terima kasih!`;
}

/**
 * Format formulir pesan kontak untuk dikirim via WhatsApp
 */
export function formatContactMessage(payload: {
  name: string;
  phone: string;
  service: string;
  location?: string;
  message?: string;
}): string {
  return `*FORMULIR KONSULTASI WEBSITE - DEDI BOR*
---------------------------------------
Halo DEDI BOR, saya ingin berkonsultasi mengenai jasa Anda:

• *Nama:* ${payload.name}
• *No. Telepon / WA:* ${payload.phone}
• *Layanan:* ${payload.service}
• *Alamat / Lokasi Proyek:* ${payload.location || '-'}
• *Pesan / Kebutuhan:* 
${payload.message || 'Mohon informasi ketersediaan jadwal survei dan estimasi harga.'}

Mohon dapat dihubungi kembali. Terima kasih.`;
}
