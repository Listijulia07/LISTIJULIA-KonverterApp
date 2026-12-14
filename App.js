import { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Ganti dengan identitasmu.
const PEMBUAT = 'Listi Julia Ningrum - 20242010030';

// Daftar konversi. hitung = arah normal, balik = arah sebaliknya.
const KONVERSI = [
  { id: 'km-mil', label: 'Km / Mil', asal: 'km', tujuan: 'mil', hitung: (x) => x * 0.621371, balik: (x) => x / 0.621371 },
  { id: 'kg-lb', label: 'Kg / Pon', asal: 'kg', tujuan: 'lb', hitung: (x) => x * 2.20462, balik: (x) => x / 2.20462 },
  { id: 'c-f', label: '°C / °F', asal: '°C', tujuan: '°F', hitung: (x) => (x * 9) / 5 + 32, balik: (x) => ((x - 32) * 5) / 9 },
  { id: 'm-ft', label: 'Meter / Kaki', asal: 'm', tujuan: 'ft', hitung: (x) => x * 3.28084, balik: (x) => x / 3.28084 },
  { id: 'l-gal', label: 'Liter / Galon', asal: 'L', tujuan: 'gal', hitung: (x) => x * 0.264172, balik: (x) => x / 0.264172 },
];

// Hanya menerima angka, boleh minus dan satu titik desimal.
const POLA_ANGKA = /^-?(\d+(\.\d*)?|\.\d+)$/;

export default function App() {
  const [angka, setAngka] = useState('');
  const [pilihan, setPilihan] = useState(KONVERSI[0]);
  const [terbalik, setTerbalik] = useState(false);

  const satuanAsal = terbalik ? pilihan.tujuan : pilihan.asal;
  const satuanHasil = terbalik ? pilihan.asal : pilihan.tujuan;

  // Koma (format Indonesia) diganti titik.
  const teks = angka.trim().replace(',', '.');
  const valid = POLA_ANGKA.test(teks);
  const salah = teks !== '' && !valid;
  const rumus = terbalik ? pilihan.balik : pilihan.hitung;
  const hasil = valid ? `${rumus(Number(teks)).toFixed(2)} ${satuanHasil}` : '-';

  return (
    <ScrollView
      style={styles.layar}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar style="dark" />
      <Text style={styles.judul}>Konverter Satuan</Text>

      <View style={styles.baris}>
        {KONVERSI.map((item) => {
          const aktif = pilihan.id === item.id;
          return (
            <TouchableOpacity
              key={item.id}
              style={[styles.tombol, aktif && styles.tombolAktif]}
              onPress={() => setPilihan(item)}
            >
              <Text style={[styles.teksTombol, aktif && styles.teksTombolAktif]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <TouchableOpacity style={styles.tombolTukar} onPress={() => setTerbalik(!terbalik)}>
        <Text style={styles.teksTukar}>
          ⇄ Tukar arah ({satuanAsal} → {satuanHasil})
        </Text>
      </TouchableOpacity>

      <Text style={styles.label}>Masukkan angka ({satuanAsal})</Text>
      <TextInput
        style={[styles.input, salah && styles.inputSalah]}
        value={angka}
        onChangeText={setAngka}
        keyboardType="numeric"
        placeholder="Contoh: 10"
      />
      {salah && <Text style={styles.peringatan}>Input bukan angka yang benar.</Text>}

      <View style={styles.kotakHasil}>
        <Text style={styles.label}>Hasil</Text>
        <Text style={styles.hasil}>{hasil}</Text>
      </View>

      <TouchableOpacity style={styles.tombolReset} onPress={() => setAngka('')}>
        <Text style={styles.teksReset}>Hapus</Text>
      </TouchableOpacity>

      <Text style={styles.pembuat}>{PEMBUAT}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  layar: { flex: 1, backgroundColor: '#F2F7F6' },
  container: { flexGrow: 1, padding: 24, paddingTop: 72, paddingBottom: 72 },
  judul: { fontSize: 30, fontWeight: '800', marginBottom: 24, color: '#0F4C45' },
  baris: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  tombol: { paddingVertical: 10, paddingHorizontal: 14, borderRadius: 20, backgroundColor: '#DCEBE8' },
  tombolAktif: { backgroundColor: '#0F766E' },
  teksTombol: { color: '#0F4C45', fontWeight: '600' },
  teksTombolAktif: { color: '#FFFFFF' },
  tombolTukar: { borderWidth: 1, borderColor: '#0F766E', borderRadius: 8, padding: 12, alignItems: 'center', marginBottom: 20 },
  teksTukar: { color: '#0F766E', fontWeight: '700', fontSize: 16 },
  label: { fontSize: 14, color: '#52606D', marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#CBD2D9', borderRadius: 8, backgroundColor: '#FFFFFF', padding: 14, fontSize: 20, marginBottom: 8 },
  inputSalah: { borderColor: '#B42318' },
  peringatan: { color: '#B42318', marginBottom: 8 },
  kotakHasil: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 18, marginTop: 12, marginBottom: 16 },
  hasil: { fontSize: 32, fontWeight: '700', color: '#0F4C45' },
  tombolReset: { alignSelf: 'flex-start', padding: 10 },
  teksReset: { color: '#B42318', fontWeight: '600' },
  pembuat: { marginTop: 'auto', paddingTop: 24, textAlign: 'center', color: '#7B8794' },
});