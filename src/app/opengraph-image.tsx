import { ImageResponse } from 'next/og';
export const alt = 'SewaApartement – Marketplace Sewa Apartemen JABODETABEK';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #142757 0%, #1d6ef5 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 40, letterSpacing: 6, color: '#bcd6ff' }}>SEWA APARTEMEN JABODETABEK</div>
        <div style={{ fontSize: 120, fontWeight: 700, lineHeight: 1.1, marginTop: 24 }}>SewaApartement</div>
        <div style={{ fontSize: 40, marginTop: 24, color: '#d9e9ff' }}>
          Ribuan pilihan untuk mahasiswa, pekerja, dan keluarga
        </div>
      </div>
    ),
    size
  );
}
