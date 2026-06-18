import React, { useState, useEffect, useMemo } from 'react';
import { 
  School, 
  Users, 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  FileSpreadsheet, 
  AlertTriangle, 
  History, 
  UserCheck, 
  Settings, 
  LogOut, 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  Download, 
  Upload, 
  FileText, 
  Save, 
  CheckCircle, 
  User, 
  ChevronRight, 
  Book, 
  TrendingUp, 
  Sun, 
  Moon, 
  Menu, 
  X,
  Filter,
  Check,
  RefreshCw,
  Clock,
  Printer
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  Legend, 
  LineChart, 
  Line,
  CartesianGrid,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// ==========================================
// MOCK INITIAL SEED DATA (SMP NEGERI 1 INDONESIA)
// ==========================================
const INITIAL_SEKOLAH = {
  id: "sch-1",
  npsn: "20103241",
  nama: "SMP Negeri 1 Madani",
  alamat: "Jl. Pendidikan No. 45, Kecamatan Cerdas, Kota Pintar",
  id_kecamatan_dapodik: "32.04.11.2001",
  tahun_ajaran_aktif: "2025/2026 Ganjil"
};

const INITIAL_USERS = [
  { id: "usr-1", username: "superadmin", nama: "Budi Santoso", role: "SUPER_ADMIN", is_active: true },
  { id: "usr-2", username: "operator1", nama: "Siti Rahma", role: "OPERATOR_DAPODIK", is_active: true },
  { id: "usr-3", username: "guru1", nama: "Dr. Achmad Syafi'i", role: "GURU", is_active: true },
  { id: "usr-4", username: "guru2", nama: "Endang Susilowati, S.Pd.", role: "GURU", is_active: true },
  { id: "usr-5", username: "siswa1", nama: "Muhammad Farel", role: "MURID", is_active: true },
];

const INITIAL_GTK = [
  { id: "gtk-1", nuptk: "9876543210123456", nik: "3204111204780001", nip: "197804122005011002", nama: "Dr. Achmad Syafi'i", mapel_sertifikasi: "Matematika", status_kepegawaian: "PNS", golongan: "IV/a", tmt: "2005-01-01", user_id: "usr-3" },
  { id: "gtk-2", nuptk: "1234567890123456", nik: "3204112308820003", nip: "198208232009042001", nama: "Endang Susilowati, S.Pd.", mapel_sertifikasi: "Bahasa Indonesia", status_kepegawaian: "PNS", golongan: "III/c", tmt: "2009-04-01", user_id: "usr-4" },
  { id: "gtk-3", nuptk: "4567891230123456", nik: "3204114405890002", nip: "-", nama: "Irfan Bahdim, S.Pd.", mapel_sertifikasi: "Pendidikan Jasmani", status_kepegawaian: "GTT (Guru Tidak Tetap)", golongan: "-", tmt: "2018-07-15", user_id: "" }
];

const INITIAL_ROMBEL = [
  { id: "rombel-1", nama: "Kelas VII-A", tingkat: "7", kurikulum: "Kurikulum Merdeka", wali_kelas_id: "gtk-1", tahun_ajaran: "2025/2026" },
  { id: "rombel-2", nama: "Kelas VIII-A", tingkat: "8", kurikulum: "Kurikulum Merdeka", wali_kelas_id: "gtk-2", tahun_ajaran: "2025/2026" },
  { id: "rombel-3", nama: "Kelas IX-A", tingkat: "9", kurikulum: "Kurikulum 2013", wali_kelas_id: "", tahun_ajaran: "2025/2026" },
];

const INITIAL_PESERTA_DIDIK = [
  { id: "pd-1", nisn: "0098234123", nik: "3204111202090001", nama: "Muhammad Farel", jk: "L", tgl_lahir: "2009-02-12", agama: "Islam", no_kk: "3204111212051234", nama_ayah: "Heri Siswanto", nama_ibu: "Siti Aminah", alamat: "Perum Cemerlang Indah No. 12", rombel_id: "rombel-1", status: "AKTIF" },
  { id: "pd-2", nisn: "0098234124", nik: "3204115408090002", nama: "Aurelia Shanti", jk: "P", tgl_lahir: "2009-08-14", agama: "Kristen", no_kk: "3204111212055678", nama_ayah: "Ignatius Robert", nama_ibu: "Dewi Lestari", alamat: "Jl. Kenanga Timur No. 3", rombel_id: "rombel-1", status: "AKTIF" },
  { id: "pd-3", nisn: "0087123456", nik: "3204112211080005", nama: "Rizky Ramadhan", jk: "L", tgl_lahir: "2008-11-22", agama: "Islam", no_kk: "3204111212059900", nama_ayah: "Bambang Pamungkas", nama_ibu: "Rini Astuti", alamat: "Kampung Baru RT 02/05", rombel_id: "rombel-2", status: "AKTIF" },
  { id: "pd-4", nisn: "0087123457", nik: "", nama: "Putri Amanda", jk: "P", tgl_lahir: "2008-05-03", agama: "Islam", no_kk: "3204111212053322", nama_ayah: "Suradi", nama_ibu: "Hartini", alamat: "Samping Masjid Raya", rombel_id: "", status: "AKTIF" }, // Data bermasalah (NIK Kosong & Siswa Tanpa Rombel)
  { id: "pd-5", nisn: "0098234123", nik: "3204113204090009", nama: "Duplikat NISN Test", jk: "L", tgl_lahir: "2009-04-12", agama: "Budha", no_kk: "3204111212058811", nama_ayah: "Ahok", nama_ibu: "Mei Ling", alamat: "Jl. Pancoran Mas", rombel_id: "rombel-1", status: "AKTIF" } // Data bermasalah (NISN Duplikat dengan pd-1)
];

const INITIAL_PEMBELAJARAN = [
  { id: "pemb-1", guru_id: "gtk-1", rombel_id: "rombel-1", mapel: "Matematika", jam_mengajar: 5 },
  { id: "pemb-2", guru_id: "gtk-2", rombel_id: "rombel-1", mapel: "Bahasa Indonesia", jam_mengajar: 4 },
  { id: "pemb-3", guru_id: "gtk-1", rombel_id: "rombel-2", mapel: "Matematika", jam_mengajar: 5 },
  { id: "pemb-4", guru_id: "gtk-2", rombel_id: "rombel-2", mapel: "Bahasa Indonesia", jam_mengajar: 4 },
];

const INITIAL_NILAI = [
  { id: "nil-1", pd_id: "pd-1", pembelajaran_id: "pemb-1", jenis: "HARIAN", nilai_angka: 85, nilai_huruf: "B", semester: "Ganjil" },
  { id: "nil-2", pd_id: "pd-1", pembelajaran_id: "pemb-1", jenis: "UTS", nilai_angka: 90, nilai_huruf: "A", semester: "Ganjil" },
  { id: "nil-3", pd_id: "pd-1", pembelajaran_id: "pemb-1", jenis: "UAS", nilai_angka: 88, nilai_huruf: "B", semester: "Ganjil" },
  { id: "nil-4", pd_id: "pd-2", pembelajaran_id: "pemb-1", jenis: "UTS", nilai_angka: 70, nilai_huruf: "C", semester: "Ganjil" },
  { id: "nil-5", pd_id: "pd-2", pembelajaran_id: "pemb-1", jenis: "UAS", nilai_angka: 78, nilai_huruf: "B", semester: "Ganjil" },
  { id: "nil-6", pd_id: "pd-1", pembelajaran_id: "pemb-2", jenis: "UAS", nilai_angka: 92, nilai_huruf: "A", semester: "Ganjil" },
];

const INITIAL_ABSENSI = [
  { id: "abs-1", pd_id: "pd-1", tanggal: "2026-06-15", status: "H", keterangan: "Hadir tepat waktu" },
  { id: "abs-2", pd_id: "pd-2", tanggal: "2026-06-15", status: "S", keterangan: "Demam tinggi" },
  { id: "abs-3", pd_id: "pd-3", tanggal: "2026-06-15", status: "H", keterangan: "Hadir" },
  { id: "abs-4", pd_id: "pd-1", tanggal: "2026-06-16", status: "H", keterangan: "Hadir" },
  { id: "abs-5", pd_id: "pd-2", tanggal: "2026-06-16", status: "I", keterangan: "Acara keluarga" },
];

const INITIAL_JURNAL = [
  { id: "jur-1", guru_id: "gtk-1", tanggal: "2026-06-15", materi: "Persamaan Linear Dua Variabel", metode: "Diskusi & Pemecahan Masalah", jam_ke: "1-2" },
  { id: "jur-2", guru_id: "gtk-2", tanggal: "2026-06-15", materi: "Menulis Teks Prosedur Kompleks", metode: "Project Based Learning", jam_ke: "3-5" },
];

const INITIAL_AUDIT_LOG = [
  { id: "log-1", user_id: "usr-2", aksi: "INSERT", tabel: "PesertaDidik", record_id: "pd-1", old_data: "-", new_data: "NISN: 0098234123, Nama: Muhammad Farel", created_at: "2026-06-10 09:30:15" },
  { id: "log-2", user_id: "usr-3", aksi: "UPDATE", tabel: "Nilai", record_id: "nil-1", old_data: "nilai_angka: 80", new_data: "nilai_angka: 85", created_at: "2026-06-11 14:10:02" },
  { id: "log-3", user_id: "usr-2", aksi: "UPDATE", tabel: "PesertaDidik", record_id: "pd-4", old_data: "alamat: Jl. Mawar No. 1", new_data: "alamat: Samping Masjid Raya", created_at: "2026-06-12 11:05:44" }
];

// Helper validasi Zod Sederhana untuk Data Input
const validateNIK = (nik) => {
  if (!nik) return "NIK tidak boleh kosong.";
  if (nik.length !== 16) return "NIK harus tepat 16 digit.";
  if (!/^\d+$/.test(nik)) return "NIK harus berisi angka saja.";
  return null;
};

const validateNISN = (nisn) => {
  if (!nisn) return "NISN tidak boleh kosong.";
  if (nisn.length !== 10) return "NISN harus tepat 10 digit.";
  if (!/^\d+$/.test(nisn)) return "NISN harus berisi angka saja.";
  return null;
};

export default function App() {
  // ==========================================
  // STATE MANAGEMENT (GLOBAL DB SIMULATION)
  // ==========================================
  const [currentRole, setCurrentRole] = useState("SUPER_ADMIN"); // Quick Simulator Role Switcher
  const [sekolah, setSekolah] = useState(INITIAL_SEKOLAH);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [gtks, setGtks] = useState(INITIAL_GTK);
  const [rombels, setRombels] = useState(INITIAL_ROMBEL);
  const [pesertaDidiks, setPesertaDidiks] = useState(INITIAL_PESERTA_DIDIK);
  const [pembelajarans, setPembelajarans] = useState(INITIAL_PEMBELAJARAN);
  const [nilais, setNilais] = useState(INITIAL_NILAI);
  const [absensis, setAbsensis] = useState(INITIAL_ABSENSI);
  const [jurnals, setJurnals] = useState(INITIAL_JURNAL);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOG);
  
  // Theme state
  const [darkMode, setDarkMode] = useState(false);
  
  // Current active logged-in user simulation
  const [currentUser, setCurrentUser] = useState(INITIAL_USERS[0]); // Default Super Admin

  // Navigation sidebar & sub-tabs
  const [activeMenu, setActiveMenu] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Filter & Search states
  const [pdSearch, setPdSearch] = useState("");
  const [pdFilterRombel, setPdFilterRombel] = useState("ALL");
  const [pdFilterJK, setPdFilterJK] = useState("ALL");
  
  const [gtkSearch, setGtkSearch] = useState("");
  const [gtkFilterStatus, setGtkFilterStatus] = useState("ALL");

  // State toast pemberitahuan
  const [toasts, setToasts] = useState([]);
  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Switcher login simulasi jika user mengganti role
  useEffect(() => {
    const matchedUser = users.find(u => u.role === currentRole);
    if (matchedUser) {
      setCurrentUser(matchedUser);
      addToast(`Masuk sebagai ${matchedUser.nama} (${matchedUser.role})`, "info");
    }
  }, [currentRole]);

  // ==========================================
  // METODE CRON / VALIDASI DATA INVALID GTK/PD
  // ==========================================
  const validasiIsuDapodik = useMemo(() => {
    const IsuList = [];
    
    // 1. Cek NISN duplikat
    const nisnCounts = {};
    pesertaDidiks.forEach(pd => {
      if (pd.nisn) {
        nisnCounts[pd.nisn] = (nisnCounts[pd.nisn] || 0) + 1;
      }
    });
    
    // 2. Scan peserta didik
    pesertaDidiks.forEach(pd => {
      if (pd.nisn && nisnCounts[pd.nisn] > 1) {
        IsuList.push({
          id: `isu-pd-nisn-${pd.id}`,
          tipe: "ERROR",
          kategori: "Peserta Didik",
          keterangan: `Siswa [${pd.nama}] memiliki NISN duplikat (${pd.nisn})`,
          rekomendasi: "Ubah NISN pada form edit siswa agar unik sesuai Dapodikdasmen."
        });
      }
      if (!pd.nik || pd.nik.trim() === "") {
        IsuList.push({
          id: `isu-pd-nik-${pd.id}`,
          tipe: "WARNING",
          kategori: "Peserta Didik",
          keterangan: `Siswa [${pd.nama}] memiliki NIK kosong`,
          rekomendasi: "Wajib input NIK 16 digit sesuai Kartu Keluarga untuk verifikasi data kependudukan Dukcapil."
        });
      }
      if (!pd.rombel_id || pd.rombel_id === "") {
        IsuList.push({
          id: `isu-pd-rombel-${pd.id}`,
          tipe: "WARNING",
          kategori: "Peserta Didik",
          keterangan: `Siswa [${pd.nama}] belum masuk Rombongan Belajar (Rombel)`,
          rekomendasi: "Petakan siswa ke rombel melalui menu edit siswa atau manajemen rombel."
        });
      }
    });

    // 3. Scan GTK
    gtks.forEach(g => {
      if (!g.nuptk || g.nuptk === "-" || g.nuptk.trim() === "") {
        IsuList.push({
          id: `isu-gtk-nuptk-${g.id}`,
          tipe: "WARNING",
          kategori: "PTK",
          keterangan: `Pendidik [${g.nama}] belum memiliki NUPTK`,
          rekomendasi: "Ajukan penerbitan NUPTK di sistem Kemdikbud jika sudah memenuhi syarat."
        });
      }
      if (!g.nik || g.nik.trim() === "") {
        IsuList.push({
          id: `isu-gtk-nik-${g.id}`,
          tipe: "ERROR",
          kategori: "PTK",
          keterangan: `Pendidik [${g.nama}] memiliki NIK kosong`,
          rekomendasi: "Segera edit profil GTK untuk memasukkan NIK valid."
        });
      }
    });

    return IsuList;
  }, [pesertaDidiks, gtks]);

  // ==========================================
  // STATE INPUT FORMS (CRUD MODALS)
  // ==========================================
  const [modalType, setModalType] = useState(null); // 'ADD_PD', 'EDIT_PD', 'ADD_GTK', 'EDIT_GTK', 'ADD_ROMBEL', 'CONFIRM_DELETE', 'DETAIL_RAPOR'
  const [selectedItem, setSelectedItem] = useState(null);
  
  // Temp form states
  const [formPD, setFormPD] = useState({
    nisn: "", nik: "", nama: "", jk: "L", tgl_lahir: "", agama: "Islam",
    no_kk: "", nama_ayah: "", nama_ibu: "", alamat: "", rombel_id: "", status: "AKTIF"
  });

  const [formGTK, setFormGTK] = useState({
    nuptk: "", nik: "", nip: "", nama: "", mapel_sertifikasi: "",
    status_kepegawaian: "PNS", golongan: "III/a", tmt: "", user_id: ""
  });

  // Log auditing helper
  const logAudit = (aksi, tabel, recordId, oldVal, newVal) => {
    const timestamp = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newLog = {
      id: `log-${Date.now()}`,
      user_id: currentUser.id,
      aksi,
      tabel,
      record_id: recordId,
      old_data: typeof oldVal === 'object' ? JSON.stringify(oldVal) : oldVal,
      new_data: typeof newVal === 'object' ? JSON.stringify(newVal) : newVal,
      created_at: timestamp
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Save Peserta Didik (Add/Edit)
  const handleSavePD = (e) => {
    e.preventDefault();
    const nisnErr = validateNISN(formPD.nisn);
    const nikErr = formPD.nik ? validateNIK(formPD.nik) : null;
    
    if (nisnErr) {
      addToast(nisnErr, "error");
      return;
    }
    if (nikErr) {
      addToast(nikErr, "error");
      return;
    }

    if (modalType === 'ADD_PD') {
      const newPdId = `pd-${Date.now()}`;
      const newPDObj = { ...formPD, id: newPdId };
      setPesertaDidiks(prev => [...prev, newPDObj]);
      logAudit("INSERT", "PesertaDidik", newPdId, "-", newPDObj);
      addToast("Berhasil menambah peserta didik baru!", "success");
    } else if (modalType === 'EDIT_PD') {
      const oldPd = pesertaDidiks.find(p => p.id === selectedItem.id);
      setPesertaDidiks(prev => prev.map(p => p.id === selectedItem.id ? { ...formPD, id: selectedItem.id } : p));
      logAudit("UPDATE", "PesertaDidik", selectedItem.id, oldPd, formPD);
      addToast("Berhasil memperbarui data peserta didik!", "success");
    }
    setModalType(null);
  };

  // Save GTK (Add/Edit)
  const handleSaveGTK = (e) => {
    e.preventDefault();
    const nikErr = formGTK.nik ? validateNIK(formGTK.nik) : null;
    if (nikErr) {
      addToast(nikErr, "error");
      return;
    }

    if (modalType === 'ADD_GTK') {
      const newGtkId = `gtk-${Date.now()}`;
      const newGTKObj = { ...formGTK, id: newGtkId };
      setGtks(prev => [...prev, newGTKObj]);
      logAudit("INSERT", "GTK", newGtkId, "-", newGTKObj);
      addToast("Berhasil menambahkan Pendidik/Tenaga Kependidikan baru!", "success");
    } else if (modalType === 'EDIT_GTK') {
      const oldGtk = gtks.find(g => g.id === selectedItem.id);
      setGtks(prev => prev.map(g => g.id === selectedItem.id ? { ...formGTK, id: selectedItem.id } : g));
      logAudit("UPDATE", "GTK", selectedItem.id, oldGtk, formGTK);
      addToast("Berhasil memperbarui data GTK!", "success");
    }
    setModalType(null);
  };

  // Delete Item (Soft Delete / Filter update)
  const handleDeleteItem = () => {
    if (selectedItem.type === 'PD') {
      const oldPd = pesertaDidiks.find(p => p.id === selectedItem.id);
      // Soft-delete simulasi dengan set status NON-AKTIF
      setPesertaDidiks(prev => prev.map(p => p.id === selectedItem.id ? { ...p, status: "NON-AKTIF" } : p));
      logAudit("DELETE_SOFT", "PesertaDidik", selectedItem.id, oldPd, { ...oldPd, status: "NON-AKTIF" });
      addToast("Peserta didik berhasil di-nonaktifkan.", "success");
    } else if (selectedItem.type === 'GTK') {
      const oldGtk = gtks.find(g => g.id === selectedItem.id);
      setGtks(prev => prev.filter(g => g.id !== selectedItem.id));
      logAudit("DELETE_HARD", "GTK", selectedItem.id, oldGtk, "DELETED");
      addToast("Data GTK berhasil dihapus permanen.", "success");
    }
    setModalType(null);
  };

  // Prepare Forms for Add / Edit
  const openAddPD = () => {
    setFormPD({
      nisn: "", nik: "", nama: "", jk: "L", tgl_lahir: "2010-01-01", agama: "Islam",
      no_kk: "", nama_ayah: "", nama_ibu: "", alamat: "", rombel_id: "", status: "AKTIF"
    });
    setModalType('ADD_PD');
  };

  const openEditPD = (pd) => {
    setSelectedItem(pd);
    setFormPD({ ...pd });
    setModalType('EDIT_PD');
  };

  const openAddGTK = () => {
    setFormGTK({
      nuptk: "", nik: "", nip: "", nama: "", mapel_sertifikasi: "",
      status_kepegawaian: "PNS", golongan: "III/a", tmt: "2020-01-01", user_id: ""
    });
    setModalType('ADD_GTK');
  };

  const openEditGTK = (gtk) => {
    setSelectedItem(gtk);
    setFormGTK({ ...gtk });
    setModalType('EDIT_GTK');
  };

  // ==========================================
  // GURU DASHBOARD STATES & HANDLERS
  // ==========================================
  const matchedGtk = useMemo(() => {
    return gtks.find(g => g.user_id === currentUser.id) || gtks[0];
  }, [currentUser, gtks]);

  const guruPembelajarans = useMemo(() => {
    return pembelajarans.filter(p => p.guru_id === matchedGtk.id);
  }, [matchedGtk, pembelajarans]);

  const [guruSelectedRombel, setGuruSelectedRombel] = useState(INITIAL_ROMBEL[0].id);
  const [guruSelectedMapel, setGuruSelectedMapel] = useState("Matematika");
  const [guruSelectedJenisNilai, setGuruSelectedJenisNilai] = useState("HARIAN");
  
  // Ambil daftar murid yang satu rombel
  const guruRombelStudents = useMemo(() => {
    return pesertaDidiks.filter(pd => pd.rombel_id === guruSelectedRombel && pd.status === "AKTIF");
  }, [pesertaDidiks, guruSelectedRombel]);

  // Temporary scores input map
  const [tempScores, setTempScores] = useState({}); // { [studentId]: scoreNumber }
  
  // Set default scores when selection changes
  useEffect(() => {
    const scores = {};
    guruRombelStudents.forEach(st => {
      // cari nilai yang ada
      const matchPemb = pembelajarans.find(p => p.rombel_id === guruSelectedRombel && p.mapel === guruSelectedMapel);
      if (matchPemb) {
        const existingNilai = nilais.find(n => n.pd_id === st.id && n.pembelajaran_id === matchPemb.id && n.jenis === guruSelectedJenisNilai);
        scores[st.id] = existingNilai ? existingNilai.nilai_angka : "";
      } else {
        scores[st.id] = "";
      }
    });
    setTempScores(scores);
  }, [guruSelectedRombel, guruSelectedMapel, guruSelectedJenisNilai, guruRombelStudents, nilais, pembelajarans]);

  const convertAngkaKeHuruf = (num) => {
    const val = Number(num);
    if (isNaN(val)) return "-";
    if (val >= 86) return "A";
    if (val >= 71) return "B";
    if (val >= 56) return "C";
    return "D";
  };

  const handleBulkSaveNilai = () => {
    const matchPemb = pembelajarans.find(p => p.rombel_id === guruSelectedRombel && p.mapel === guruSelectedMapel);
    if (!matchPemb) {
      addToast("Jadwal pembelajaran mapel ini tidak ditemukan di rombel.", "error");
      return;
    }

    let updatedNilai = [...nilais];
    let countSaved = 0;

    Object.keys(tempScores).forEach(studentId => {
      const scoreVal = tempScores[studentId];
      if (scoreVal !== "" && scoreVal !== undefined) {
        const valNum = Number(scoreVal);
        if (valNum < 0 || valNum > 100) return;

        // Cari apakah nilai sudah pernah ada
        const idx = updatedNilai.findIndex(n => n.pd_id === studentId && n.pembelajaran_id === matchPemb.id && n.jenis === guruSelectedJenisNilai);
        
        const nilaiBaru = {
          id: idx !== -1 ? updatedNilai[idx].id : `nil-${Date.now()}-${studentId}`,
          pd_id: studentId,
          pembelajaran_id: matchPemb.id,
          jenis: guruSelectedJenisNilai,
          nilai_angka: valNum,
          nilai_huruf: convertAngkaKeHuruf(valNum),
          semester: "Ganjil"
        };

        if (idx !== -1) {
          updatedNilai[idx] = nilaiBaru;
        } else {
          updatedNilai.push(nilaiBaru);
        }
        countSaved++;
      }
    });

    setNilais(updatedNilai);
    logAudit("BULK_UPDATE", "Nilai", `rombel-${guruSelectedRombel}`, "Beberapa Data Nilai Siswa", `${countSaved} Data Disimpan`);
    addToast(`Berhasil menyimpan ${countSaved} nilai siswa ke pangkalan data!`, "success");
  };

  // Absensi Harian Guru State
  const [guruAbsenTanggal, setGuruAbsenTanggal] = useState(new Date().toISOString().substring(0, 10));
  const [tempAbsensi, setTempAbsensi] = useState({}); // { [studentId]: 'H' | 'S' | 'I' | 'A' }

  useEffect(() => {
    const absObj = {};
    guruRombelStudents.forEach(st => {
      const matchedAbs = absensis.find(a => a.pd_id === st.id && a.tanggal === guruAbsenTanggal);
      absObj[st.id] = matchedAbs ? matchedAbs.status : "H"; // default Hadir
    });
    setTempAbsensi(absObj);
  }, [guruSelectedRombel, guruAbsenTanggal, guruRombelStudents, absensis]);

  const handleSaveBulkAbsensi = () => {
    let updatedAbs = [...absensis];
    let saved = 0;
    
    Object.keys(tempAbsensi).forEach(stId => {
      const statusAbs = tempAbsensi[stId];
      const idx = updatedAbs.findIndex(a => a.pd_id === stId && a.tanggal === guruAbsenTanggal);
      const dataAbs = {
        id: idx !== -1 ? updatedAbs[idx].id : `abs-${Date.now()}-${stId}`,
        pd_id: stId,
        tanggal: guruAbsenTanggal,
        status: statusAbs,
        keterangan: statusAbs === 'H' ? 'Hadir tepat waktu' : (statusAbs === 'S' ? 'Sakit' : (statusAbs === 'I' ? 'Izin' : 'Tanpa Keterangan'))
      };

      if (idx !== -1) {
        updatedAbs[idx] = dataAbs;
      } else {
        updatedAbs.push(dataAbs);
      }
      saved++;
    });

    setAbsensis(updatedAbs);
    logAudit("BULK_INSERT", "Absensi", `rombel-${guruSelectedRombel}`, "-", `Absensi ${saved} siswa tgl ${guruAbsenTanggal}`);
    addToast(`Kehadiran ${saved} siswa berhasil diperbarui!`, "success");
  };

  // Jurnal Mengajar EMIS + Draft Auto-Save
  const [jurnalForm, setJurnalForm] = useState({
    tanggal: new Date().toISOString().substring(0, 10),
    jam_ke: "1-2",
    materi: "",
    metode: "Ceramah & Tanya Jawab",
    media: "Proyektor & Slide Presentasi",
    penilaian: "Latihan Soal Mandiri"
  });

  // Load draft jurnal dari localStorage jika ada
  useEffect(() => {
    const savedDraft = localStorage.getItem("jurnal_emis_draft");
    if (savedDraft) {
      try {
        setJurnalForm(JSON.parse(savedDraft));
        addToast("Melanjutkan draft pengisian jurnal EMIS yang tersimpan otomatis.", "info");
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Simpan ke localStorage setiap ada perubahan form (Auto-save)
  const handleJurnalChange = (field, value) => {
    const updated = { ...jurnalForm, [field]: value };
    setJurnalForm(updated);
    localStorage.setItem("jurnal_emis_draft", JSON.stringify(updated));
  };

  const handleSimpanJurnal = (e) => {
    e.preventDefault();
    if (!jurnalForm.materi.trim()) {
      addToast("Isi materi pembelajaran terlebih dahulu.", "error");
      return;
    }

    const newJurObj = {
      id: `jur-${Date.now()}`,
      guru_id: matchedGtk.id,
      ...jurnalForm
    };

    setJurnals(prev => [...prev, newJurObj]);
    logAudit("INSERT", "JurnalMengajar", newJurObj.id, "-", newJurObj);
    addToast("Jurnal Pembelajaran EMIS berhasil dilaporkan ke dinas!", "success");
    
    // Clear draft
    localStorage.removeItem("jurnal_emis_draft");
    setJurnalForm({
      tanggal: new Date().toISOString().substring(0, 10),
      jam_ke: "1-2",
      materi: "",
      metode: "Ceramah & Tanya Jawab",
      media: "Proyektor & Slide Presentasi",
      penilaian: "Latihan Soal Mandiri"
    });
  };

  // ==========================================
  // SISWA DASHBOARD VIEW SIMULATION
  // ==========================================
  const matchedSiswa = useMemo(() => {
    // Cari user ID yang cocok dengan murid, jika tidak ada, ambil murid pertama pd-1
    return pesertaDidiks.find(p => p.nama.toLowerCase().includes(currentUser.nama.toLowerCase())) || pesertaDidiks[0];
  }, [currentUser, pesertaDidiks]);

  const siswaRombel = useMemo(() => {
    return rombels.find(r => r.id === matchedSiswa.rombel_id) || { nama: "Belum masuk Rombel", tingkat: "-", kurikulum: "-" };
  }, [matchedSiswa, rombels]);

  // Statistik Kehadiran Siswa
  const siswaAbsensiStats = useMemo(() => {
    const records = absensis.filter(a => a.pd_id === matchedSiswa.id);
    const total = records.length;
    if (total === 0) return { H: 0, S: 0, I: 0, A: 0, persen: 100, total: 0 };
    const h = records.filter(r => r.status === "H").length;
    const s = records.filter(r => r.status === "S").length;
    const i = records.filter(r => r.status === "I").length;
    const a = records.filter(r => r.status === "A").length;
    const persen = Math.round(((h + s + i) / total) * 100);
    return { H: h, S: s, I: i, A: a, persen, total };
  }, [matchedSiswa, absensis]);

  // Nilai Semester Siswa
  const siswaNilaiDaftar = useMemo(() => {
    // cari pembelajaran di rombel siswa
    const rombelPembs = pembelajarans.filter(p => p.rombel_id === matchedSiswa.rombel_id);
    return rombelPembs.map(pemb => {
      const mapelNilais = nilais.filter(n => n.pd_id === matchedSiswa.id && n.pembelajaran_id === pemb.id);
      const harian = mapelNilais.find(n => n.jenis === "HARIAN")?.nilai_angka || 0;
      const uts = mapelNilais.find(n => n.jenis === "UTS")?.nilai_angka || 0;
      const uas = mapelNilais.find(n => n.jenis === "UAS")?.nilai_angka || 0;
      // Rata-rata sederhana
      const rata = Math.round((harian + uts + uas) / ( (harian?1:0) + (uts?1:0) + (uas?1:0) || 1 ));

      return {
        id: pemb.id,
        mapel: pemb.mapel,
        harian,
        uts,
        uas,
        rata,
        huruf: convertAngkaKeHuruf(rata)
      };
    });
  }, [matchedSiswa, pembelajarans, nilais]);

  // ==========================================
  // EXPORT SINKRONISASI DAPODIK (API SIMULATION)
  // ==========================================
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncHistory, setSyncHistory] = useState([
    { tanggal: "2026-06-12 23:50:01", status: "SUKSES", record: 95, operator: "Siti Rahma" },
    { tanggal: "2026-06-05 08:12:30", status: "SUKSES", record: 92, operator: "Siti Rahma" },
  ]);

  const handleSinkronisasiDapodik = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      const totalRecords = pesertaDidiks.length + gtks.length + rombels.length;
      const tglNow = new Date().toISOString().replace('T', ' ').substring(0, 19);
      setSyncHistory(prev => [{
        tanggal: tglNow,
        status: "SUKSES",
        record: totalRecords,
        operator: currentUser.nama
      }, ...prev]);
      addToast("Koneksi berhasil! Seluruh data Dapodik berhasil disinkronkan ke server pusat Pusdatin.", "success");
    }, 2000);
  };

  const handleExportDapodikXls = () => {
    addToast("Mempersiapkan penataan file spreadsheet standar Dapodikdasmen...", "info");
    setTimeout(() => {
      // Create CSV mock string
      let csvContent = "data:text/csv;charset=utf-8,";
      csvContent += "=== DAPODIKDASMEN REKAP EXPORT INTEGRITY ===\n";
      csvContent += `Tahun Ajaran: ${sekolah.tahun_ajaran_aktif}\n`;
      csvContent += `NPSN: ${sekolah.npsn}\n`;
      csvContent += `Sekolah: ${sekolah.nama}\n\n`;
      
      csvContent += "TABEL 1: PESERTA DIDIK (SISWA)\n";
      csvContent += "ID,NISN,NIK,Nama Lengkap,Jenis Kelamin,Agama,Rombel ID,Status\n";
      pesertaDidiks.forEach(p => {
        csvContent += `"${p.id}","${p.nisn}","${p.nik}","${p.nama}","${p.jk}","${p.agama}","${p.rombel_id}","${p.status}"\n`;
      });

      csvContent += "\nTABEL 2: PENDIDIK & TENAGA KEPENDIDIKAN (GTK)\n";
      csvContent += "ID,NUPTK,NIK,NIP,Nama Lengkap,Mapel Sertifikasi,Status Kepegawaian,Golongan,TMT\n";
      gtks.forEach(g => {
        csvContent += `"${g.id}","${g.nuptk}","${g.nik}","${g.nip}","${g.nama}","${g.mapel_sertifikasi}","${g.status_kepegawaian}","${g.golongan}","${g.tmt}"\n`;
      });

      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `DAPODIK_EXPORT_${sekolah.npsn}_2026.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      addToast("File ekspor data Dapodikdasmen (27 Tabel Relasi terlampir) berhasil diunduh!", "success");
    }, 1000);
  };

  // ==========================================
  // RENDERING COMPONENTS & PAGES
  // ==========================================
  const filteredPD = useMemo(() => {
    return pesertaDidiks.filter(pd => {
      const matchSearch = pd.nama.toLowerCase().includes(pdSearch.toLowerCase()) || 
                          pd.nisn.includes(pdSearch) || 
                          (pd.nik && pd.nik.includes(pdSearch));
      const matchRombel = pdFilterRombel === "ALL" ? true : pd.rombel_id === pdFilterRombel;
      const matchJK = pdFilterJK === "ALL" ? true : pd.jk === pdFilterJK;
      return matchSearch && matchRombel && matchJK;
    });
  }, [pesertaDidiks, pdSearch, pdFilterRombel, pdFilterJK]);

  const filteredGTK = useMemo(() => {
    return gtks.filter(g => {
      const matchSearch = g.nama.toLowerCase().includes(gtkSearch.toLowerCase()) || 
                          g.nuptk.includes(gtkSearch) || 
                          (g.nip && g.nip.includes(gtkSearch));
      const matchStatus = gtkFilterStatus === "ALL" ? true : g.status_kepegawaian === gtkFilterStatus;
      return matchSearch && matchStatus;
    });
  }, [gtks, gtkSearch, gtkFilterStatus]);

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-slate-900 text-slate-100' : 'bg-slate-50 text-slate-800'} transition-colors duration-200 font-sans`}>
      
      {/* GLOBAL NOTIF TOASTS */}
      <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none">
        {toasts.map(t => (
          <div key={t.id} className={`p-4 rounded-xl shadow-lg border pointer-events-auto flex items-start gap-3 animate-slide-in ${
            t.type === 'success' ? 'bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-950 dark:border-emerald-800 dark:text-emerald-200' :
            t.type === 'error' ? 'bg-rose-50 border-rose-200 text-rose-800 dark:bg-rose-950 dark:border-rose-800 dark:text-rose-200' :
            'bg-sky-50 border-sky-200 text-sky-800 dark:bg-sky-950 dark:border-sky-800 dark:text-sky-200'
          }`}>
            <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium">{t.message}</p>
            </div>
          </div>
        ))}
      </div>

      {/* SIMULATOR BAR HEADER */}
      <div className="bg-gradient-to-r from-cyan-900 to-blue-900 text-white px-4 py-2 text-xs flex flex-wrap justify-between items-center gap-2 border-b border-cyan-800">
        <div className="flex items-center gap-2">
          <span className="bg-yellow-500 text-slate-950 px-2 py-0.5 rounded font-bold uppercase tracking-wider text-[10px]">Dapodik & EMIS Sandbox</span>
          <span>Simulasi Alur Kerja Integrasi Data Kemdikbudristek & Kemenag</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-cyan-200">Ganti Akun & Hak Akses Simulasi:</span>
          <select 
            value={currentRole} 
            onChange={(e) => {
              setCurrentRole(e.target.value);
              setActiveMenu("dashboard");
            }}
            className="bg-cyan-800 text-white font-medium border border-cyan-600 rounded px-2 py-0.5 focus:outline-none focus:ring-1 focus:ring-cyan-300 cursor-pointer"
          >
            <option value="SUPER_ADMIN">🔑 Super Admin (Kasek/Kadis)</option>
            <option value="OPERATOR_DAPODIK">🖥️ Operator Dapodik</option>
            <option value="GURU">👨‍🏫 Guru Pengajar (GTK)</option>
            <option value="MURID">🎒 Peserta Didik (Siswa)</option>
          </select>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-1 rounded hover:bg-cyan-800 text-cyan-200 transition-colors"
            title="Toggle Tema Gelap/Terang"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* APP WRAPPER */}
      <div className="flex min-h-[calc(100vh-37px)]">
        
        {/* SIDEBAR */}
        {sidebarOpen && (
          <aside className={`w-64 border-r flex flex-col justify-between shrink-0 transition-colors ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="p-4">
              {/* KOP INSTITUSI */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-dashed border-slate-300 dark:border-slate-700">
                <div className="p-2 bg-blue-600 text-white rounded-lg">
                  <School className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="font-bold text-xs leading-tight uppercase tracking-wider text-blue-600 dark:text-blue-400">SMPN 1 Madani</h1>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">NPSN: {sekolah.npsn}</span>
                </div>
              </div>

              {/* NAV MENUS BASED ON ROLE */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 dark:text-slate-500 px-3">Menu Navigasi</span>
                
                <button 
                  onClick={() => setActiveMenu("dashboard")}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeMenu === 'dashboard' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" />
                  Dashboard Utama
                </button>

                {/* SUPER_ADMIN & OPERATOR DAPODIK MENUS */}
                {(currentRole === "SUPER_ADMIN" || currentRole === "OPERATOR_DAPODIK") && (
                  <>
                    <button 
                      onClick={() => setActiveMenu("sekolah")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'sekolah' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <School className="w-4 h-4" />
                      Profil Lembaga
                    </button>
                    <button 
                      onClick={() => setActiveMenu("pd")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'pd' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Users className="w-4 h-4" />
                      Data Peserta Didik
                    </button>
                    <button 
                      onClick={() => setActiveMenu("gtk")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'gtk' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <GraduationCap className="w-4 h-4" />
                      Data Pendidik (GTK)
                    </button>
                    <button 
                      onClick={() => setActiveMenu("rombel")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'rombel' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <BookOpen className="w-4 h-4" />
                      Rombongan Belajar
                    </button>
                    <button 
                      onClick={() => setActiveMenu("sync")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'sync' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <FileSpreadsheet className="w-4 h-4" />
                      Sinkron Dapodik
                    </button>
                    <button 
                      onClick={() => setActiveMenu("audit")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'audit' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <History className="w-4 h-4" />
                      Audit Log Perubahan
                    </button>
                  </>
                )}

                {/* GURU MENUS */}
                {currentRole === "GURU" && (
                  <>
                    <button 
                      onClick={() => setActiveMenu("input-nilai")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'input-nilai' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      Input Nilai Murid
                    </button>
                    <button 
                      onClick={() => setActiveMenu("absensi-harian")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'absensi-harian' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <UserCheck className="w-4 h-4" />
                      Presensi / Absensi
                    </button>
                    <button 
                      onClick={() => setActiveMenu("jurnal-mengajar")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'jurnal-mengajar' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Book className="w-4 h-4" />
                      Jurnal Mengajar EMIS
                    </button>
                  </>
                )}

                {/* MURID MENUS */}
                {currentRole === "MURID" && (
                  <>
                    <button 
                      onClick={() => setActiveMenu("lihat-nilai")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'lihat-nilai' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      Rapor & Nilai Saya
                    </button>
                    <button 
                      onClick={() => setActiveMenu("absensi-siswa")}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        activeMenu === 'absensi-siswa' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' : 'hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Calendar className="w-4 h-4" />
                      Presensi Bulanan
                    </button>
                  </>
                )}

              </div>
            </div>

            {/* SIDEBAR FOOTER */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-white font-bold">
                  {currentUser.nama.charAt(0)}
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-bold truncate">{currentUser.nama}</p>
                  <p className="text-[10px] text-slate-400 font-semibold">{currentUser.role}</p>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 mt-2 text-center border-t pt-2 border-dashed border-slate-300 dark:border-slate-700">SMPN 1 Madani v1.0.4-Lokal</p>
            </div>
          </aside>
        )}

        {/* MAIN BODY AREA */}
        <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {/* HEADER BAR */}
          <header className={`px-6 py-4 flex items-center justify-between border-b ${darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'}`}>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                <Menu className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-bold flex items-center gap-2">
                <School className="w-5 h-5 text-blue-600" />
                Sistem Informasi Administrasi Lembaga SMPN 1 Madani
              </h2>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-xs bg-slate-100 dark:bg-slate-700 px-3 py-1.5 rounded-full font-semibold">
                Tahun Ajaran: {sekolah.tahun_ajaran_aktif}
              </span>
              <div className="text-xs text-slate-500">
                Aktivitas Server: <span className="text-emerald-500 font-bold">● Online</span>
              </div>
            </div>
          </header>

          {/* PAGE CONTENT SWITCHER */}
          <div className="p-6 max-w-[1600px] w-full mx-auto space-y-6">

            {/* ======================================= */}
            {/* 1. DASHBOARD UTAMA PAGE */}
            {/* ======================================= */}
            {activeMenu === "dashboard" && (
              <div className="space-y-6">
                
                {/* BANNER WELCOME */}
                <div className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white rounded-2xl p-6 shadow-md relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 top-0 opacity-10 flex items-center p-4">
                    <School className="w-64 h-64" />
                  </div>
                  <div className="relative z-10 space-y-2">
                    <span className="bg-blue-500/50 text-white border border-blue-400 text-xs px-3 py-1 rounded-full font-semibold">Dashboard Terintegrasi</span>
                    <h1 className="text-2xl font-black">Selamat Datang, {currentUser.nama}!</h1>
                    <p className="text-slate-100 text-sm max-w-2xl">
                      Aplikasi administrasi sekolah ini dirancang sesuai Standar Nasional Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi serta sinkronisasi langsung dengan pangkalan data Dapodikdasmen dan EMIS GTK.
                    </p>
                  </div>
                </div>

                {/* SIKRONISASI & INTEGRITY WARNINGS FOR OPERATOR / ADMIN */}
                {(currentRole === "SUPER_ADMIN" || currentRole === "OPERATOR_DAPODIK") && (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* RINGKASAN DATA KOTAK */}
                    <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
                      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
                        <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600">
                          <Users className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-semibold">Peserta Didik</p>
                          <p className="text-xl font-bold">{pesertaDidiks.filter(p => p.status === "AKTIF").length} <span className="text-xs text-slate-400">Aktif</span></p>
                        </div>
                      </div>

                      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
                        <div className="p-3 rounded-lg bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600">
                          <GraduationCap className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-semibold">Total GTK</p>
                          <p className="text-xl font-bold">{gtks.length} <span className="text-xs text-slate-400">Orang</span></p>
                        </div>
                      </div>

                      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
                        <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/50 text-purple-600">
                          <BookOpen className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-semibold">Rombel Aktif</p>
                          <p className="text-xl font-bold">{rombels.length}</p>
                        </div>
                      </div>

                      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-3">
                        <div className="p-3 rounded-lg bg-orange-100 dark:bg-orange-900/50 text-orange-600">
                          <AlertTriangle className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="text-xs text-slate-400 font-semibold">Isu Dapodik</p>
                          <p className="text-xl font-bold text-rose-500">{validasiIsuDapodik.length}</p>
                        </div>
                      </div>
                    </div>

                    {/* SINKRONISASI QUICK STATUS */}
                    <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-sm">Status Sinkronisasi</h3>
                          <p className="text-xs text-slate-400">Hubungan server Kemdikbudristek</p>
                        </div>
                        <span className="bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 px-2 py-0.5 rounded text-[10px] font-bold">TERKONEKSI</span>
                      </div>
                      <div className="my-3 space-y-1">
                        <p className="text-xs text-slate-500">Sinkronisasi terakhir:</p>
                        <p className="text-xs font-semibold">{syncHistory[0]?.tanggal || "Belum pernah"}</p>
                      </div>
                      <button 
                        onClick={handleSinkronisasiDapodik}
                        disabled={isSyncing}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs py-2 rounded-lg flex items-center justify-center gap-2 transition-all"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                        {isSyncing ? 'Menghubungkan...' : 'Sinkronkan Sekarang'}
                      </button>
                    </div>

                  </div>
                )}

                {/* WARNING DETECTOR (INTEGRITAS DAPODIK) */}
                {(currentRole === "SUPER_ADMIN" || currentRole === "OPERATOR_DAPODIK") && (
                  <div className="bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 rounded-xl p-5">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-rose-500" />
                        <h3 className="font-bold text-rose-800 dark:text-rose-300">Hasil Deteksi Validitas & Integritas Data Dapodik / EMIS</h3>
                      </div>
                      <span className="text-xs bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-200 px-2 py-1 rounded font-bold">
                        {validasiIsuDapodik.length} Isu Ditemukan
                      </span>
                    </div>

                    {validasiIsuDapodik.length === 0 ? (
                      <div className="bg-white dark:bg-slate-800 p-4 rounded-lg text-center text-slate-500">
                        🎉 Selamat! Seluruh data kependudukan (NIK), NISN, dan Penempatan Rombongan Belajar siswa telah 100% valid.
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                        {validasiIsuDapodik.map((isu) => (
                          <div key={isu.id} className="bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700 flex justify-between gap-4 items-start shadow-xs">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${isu.tipe === 'ERROR' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                                  {isu.tipe}
                                </span>
                                <span className="text-xs font-bold text-slate-400">{isu.kategori}</span>
                              </div>
                              <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">{isu.keterangan}</p>
                              <p className="text-[11px] text-slate-500 leading-relaxed italic"><span className="font-bold text-blue-500">Solusi:</span> {isu.rekomendasi}</p>
                            </div>
                            <button 
                              onClick={() => {
                                if (isu.kategori === "Peserta Didik") setActiveMenu("pd");
                                else setActiveMenu("gtk");
                              }} 
                              className="text-xs text-blue-600 hover:underline shrink-0"
                            >
                              Perbaiki
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* GRAPHICS & LOGS PREVIEW */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  
                  {/* CHART 1: GRAFIK AGAMA & JENIS KELAMIN */}
                  <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm col-span-2 space-y-4">
                    <h3 className="font-bold text-sm">Persentase Jenis Kelamin Murid per Rombel</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={rombels.map(r => ({
                            name: r.nama,
                            Laki: pesertaDidiks.filter(p => p.rombel_id === r.id && p.jk === 'L').length,
                            Perempuan: pesertaDidiks.filter(p => p.rombel_id === r.id && p.jk === 'P').length,
                          }))}
                          margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" stroke="#888888" fontSize={12} />
                          <YAxis stroke="#888888" fontSize={12} />
                          <Tooltip />
                          <Legend />
                          <Bar dataKey="Laki" fill="#3b82f6" name="Laki-Laki (L)" />
                          <Bar dataKey="Perempuan" fill="#ec4899" name="Perempuan (P)" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* MINI AUDIT LOG VIEW */}
                  <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm space-y-4 flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-sm">Log Perubahan Terbaru</h3>
                        <History className="w-4 h-4 text-slate-400" />
                      </div>
                      <div className="space-y-3">
                        {auditLogs.slice(0, 4).map(log => (
                          <div key={log.id} className="text-xs border-b pb-2 last:border-none border-slate-100 dark:border-slate-700 space-y-1">
                            <div className="flex justify-between text-[10px] text-slate-400">
                              <span className="font-bold">{log.created_at}</span>
                              <span className="bg-slate-100 dark:bg-slate-700 px-1.5 py-0.2 rounded">{log.aksi}</span>
                            </div>
                            <p className="font-medium">Perubahan pada tabel <strong className="text-blue-500">{log.tabel}</strong></p>
                            <p className="text-[11px] text-slate-500 truncate">{log.new_data}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveMenu("audit")}
                      className="w-full text-center text-xs text-blue-600 hover:underline pt-2 border-t border-slate-100 dark:border-slate-700 font-bold"
                    >
                      Lihat Semua Audit Log
                    </button>
                  </div>

                </div>

                {/* ROLE SUMMARY CARD ONLY FOR GURU */}
                {currentRole === "GURU" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-slate-400 font-bold">GURU AKTIF</span>
                        <BookOpen className="w-5 h-5 text-blue-600" />
                      </div>
                      <h4 className="text-sm font-semibold text-slate-500">Mata Pelajaran</h4>
                      <p className="text-2xl font-bold">{matchedGtk.mapel_sertifikasi}</p>
                      <p className="text-xs text-slate-400 mt-2">NUPTK: {matchedGtk.nuptk}</p>
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-slate-400 font-bold">ROMBEL DIAMPU</span>
                        <Users className="w-5 h-5 text-emerald-600" />
                      </div>
                      <h4 className="text-sm font-semibold text-slate-500">Total Jam Mengajar</h4>
                      <p className="text-2xl font-bold">{guruPembelajarans.reduce((acc, curr) => acc + curr.jam_mengajar, 0)} Jam</p>
                      <p className="text-xs text-slate-400 mt-2">Tersebar di {guruPembelajarans.length} Kelas</p>
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs text-slate-400 font-bold">JURNAL MENGAJAR</span>
                        <FileSpreadsheet className="w-5 h-5 text-indigo-600" />
                      </div>
                      <h4 className="text-sm font-semibold text-slate-500">Jurnal Minggu Ini</h4>
                      <p className="text-2xl font-bold">{jurnals.filter(j => j.guru_id === matchedGtk.id).length} Jurnal</p>
                      <p className="text-xs text-slate-400 mt-2">Dinyatakan valid di EMIS Kemdikbud</p>
                    </div>
                  </div>
                )}

                {/* ROLE SUMMARY CARD ONLY FOR MURID */}
                {currentRole === "MURID" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                      <h4 className="text-xs text-slate-400 font-bold uppercase mb-2">Rombel Saya</h4>
                      <p className="text-xl font-bold text-blue-600">{siswaRombel.nama}</p>
                      <p className="text-xs text-slate-400 mt-1">Kurikulum: {siswaRombel.kurikulum}</p>
                    </div>
                    
                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                      <h4 className="text-xs text-slate-400 font-bold uppercase mb-2">Presensi Bulan Ini</h4>
                      <p className="text-xl font-bold text-emerald-600">{siswaAbsensiStats.persen}% Kehadiran</p>
                      <p className="text-xs text-slate-400 mt-1">{siswaAbsensiStats.H} Hadir | {siswaAbsensiStats.S} Sakit | {siswaAbsensiStats.I} Izin</p>
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
                      <h4 className="text-xs text-slate-400 font-bold uppercase mb-2">Indeks Nilai Terakhir</h4>
                      <p className="text-xl font-bold text-purple-600">Semester Ganjil</p>
                      <p className="text-xs text-slate-400 mt-1">{siswaNilaiDaftar.length} Mata Pelajaran dinilai</p>
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* ======================================= */}
            {/* 2. PROFIL LEMBAGA / SEKOLAH */}
            {/* ======================================= */}
            {activeMenu === "sekolah" && (
              <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-bold">Identitas Lembaga / Satuan Pendidikan</h3>
                  <p className="text-xs text-slate-400">Verifikasi data pokok sekolah dasar dan menengah</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Nama Satuan Pendidikan</label>
                      <input 
                        type="text" 
                        value={sekolah.nama} 
                        onChange={(e) => setSekolah({ ...sekolah, nama: e.target.value })}
                        className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">NPSN (Nomor Pokok Sekolah Nasional)</label>
                      <input 
                        type="text" 
                        value={sekolah.npsn} 
                        disabled
                        className="w-full bg-slate-100 dark:bg-slate-600 border border-slate-200 dark:border-slate-500 rounded-lg px-3 py-2 text-sm cursor-not-allowed" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Tahun Ajaran Aktif</label>
                      <select 
                        value={sekolah.tahun_ajaran_aktif}
                        onChange={(e) => setSekolah({ ...sekolah, tahun_ajaran_aktif: e.target.value })}
                        className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none"
                      >
                        <option value="2025/2026 Ganjil">2025/2026 Ganjil</option>
                        <option value="2025/2026 Genap">2025/2026 Genap</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Kecamatan Dapodik (ID)</label>
                      <input 
                        type="text" 
                        value={sekolah.id_kecamatan_dapodik} 
                        onChange={(e) => setSekolah({ ...sekolah, id_kecamatan_dapodik: e.target.value })}
                        className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Alamat Sekolah</label>
                      <textarea 
                        rows="4"
                        value={sekolah.alamat} 
                        onChange={(e) => setSekolah({ ...sekolah, alamat: e.target.value })}
                        className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-700">
                  <button 
                    onClick={() => {
                      logAudit("UPDATE", "Sekolah", sekolah.id, INITIAL_SEKOLAH, sekolah);
                      addToast("Identitas sekolah berhasil diperbarui secara lokal!", "success");
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-4 py-2 rounded-lg flex items-center gap-2"
                  >
                    <Save className="w-4 h-4" />
                    Simpan Perubahan Sekolah
                  </button>
                </div>
              </div>
            )}

            {/* ======================================= */}
            {/* 3. DATA PESERTA DIDIK (CRUD TABLE) */}
            {/* ======================================= */}
            {activeMenu === "pd" && (
              <div className="space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    <h3 className="font-bold text-sm">Manajemen Peserta Didik (Siswa)</h3>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2">
                    <button 
                      onClick={handleExportDapodikXls}
                      className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Ekspor Dapodik XLS
                    </button>
                    <button 
                      onClick={() => {
                        addToast("Template dapodik sukses diunduh. Anda dapat mengimpor file template kembali untuk sinkronisasi massal.", "info");
                      }}
                      className="bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Impor XLS Template
                    </button>
                    <button 
                      onClick={openAddPD}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Tambah Siswa Baru
                    </button>
                  </div>
                </div>

                {/* FILTERING HEADER */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                    <input 
                      type="text"
                      placeholder="Cari nama, NISN atau NIK..."
                      value={pdSearch}
                      onChange={(e) => setPdSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <select
                      value={pdFilterRombel}
                      onChange={(e) => setPdFilterRombel(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                    >
                      <option value="ALL">Semua Rombongan Belajar</option>
                      {rombels.map(r => (
                        <option key={r.id} value={r.id}>{r.nama}</option>
                      ))}
                      <option value="">[Siswa Tanpa Rombel]</option>
                    </select>
                  </div>

                  <div>
                    <select
                      value={pdFilterJK}
                      onChange={(e) => setPdFilterJK(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                    >
                      <option value="ALL">Semua Jenis Kelamin</option>
                      <option value="L">Laki-Laki (L)</option>
                      <option value="P">Perempuan (P)</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-end text-xs text-slate-400">
                    Menampilkan <span className="font-bold text-blue-500 mx-1">{filteredPD.length}</span> dari {pesertaDidiks.length} Siswa
                  </div>
                </div>

                {/* DATA TABLE */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-x-auto shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-400">
                        <th className="p-4">NISN</th>
                        <th className="p-4">NIK</th>
                        <th className="p-4">Nama Lengkap</th>
                        <th className="p-4">JK</th>
                        <th className="p-4">Orang Tua (Ibu)</th>
                        <th className="p-4">Rombel</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-700">
                      {filteredPD.length === 0 ? (
                        <tr>
                          <td colSpan="8" className="p-8 text-center text-slate-400">
                            Tidak ditemukan data peserta didik yang cocok dengan filter pencarian.
                          </td>
                        </tr>
                      ) : (
                        filteredPD.map(pd => {
                          const hasNisnErr = validateNISN(pd.nisn);
                          const hasNikErr = !pd.nik || validateNIK(pd.nik);
                          const rName = rombels.find(r => r.id === pd.rombel_id)?.nama || "Belum ada Rombel";
                          
                          return (
                            <tr key={pd.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20">
                              <td className="p-4 font-mono">
                                {pd.nisn}
                                {hasNisnErr && <span className="block text-[9px] text-rose-500 font-bold font-sans">SABOTASE NISN!</span>}
                              </td>
                              <td className="p-4 font-mono text-slate-500">
                                {pd.nik || <span className="text-rose-500 font-bold">KOSONG</span>}
                              </td>
                              <td className="p-4">
                                <span className="font-bold block">{pd.nama}</span>
                                <span className="text-[10px] text-slate-400 font-medium">Tgl Lahir: {pd.tgl_lahir}</span>
                              </td>
                              <td className="p-4">{pd.jk === 'L' ? 'Laki-Laki' : 'Perempuan'}</td>
                              <td className="p-4">{pd.nama_ibu || '-'}</td>
                              <td className="p-4">
                                <span className={`px-2 py-1 rounded text-[10px] font-semibold ${
                                  pd.rombel_id ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
                                }`}>
                                  {rName}
                                </span>
                              </td>
                              <td className="p-4">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  pd.status === 'AKTIF' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-800'
                                }`}>
                                  {pd.status}
                                </span>
                              </td>
                              <td className="p-4 text-right space-x-1 whitespace-nowrap">
                                <button 
                                  onClick={() => openEditPD(pd)}
                                  className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-blue-600" 
                                  title="Edit Siswa"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={() => {
                                    setSelectedItem({ id: pd.id, name: pd.nama, type: 'PD' });
                                    setModalType('CONFIRM_DELETE');
                                  }}
                                  className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-rose-600" 
                                  title="Non-Aktifkan Siswa"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ======================================= */}
            {/* 4. DATA GTK (CRUD TABLE) */}
            {/* ======================================= */}
            {activeMenu === "gtk" && (
              <div className="space-y-4">
                <div className="flex flex-wrap justify-between items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-blue-600" />
                    <h3 className="font-bold text-sm">Pendidik & Tenaga Kependidikan (GTK)</h3>
                  </div>

                  <button 
                    onClick={openAddGTK}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs px-3 py-2 rounded-lg flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tambah GTK Baru
                  </button>
                </div>

                {/* FILTERING HEADER GTK */}
                <div className="bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                    <input 
                      type="text"
                      placeholder="Cari nama, NUPTK atau NIP..."
                      value={gtkSearch}
                      onChange={(e) => setGtkSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                    />
                  </div>

                  <div>
                    <select
                      value={gtkFilterStatus}
                      onChange={(e) => setGtkFilterStatus(e.target.value)}
                      className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                    >
                      <option value="ALL">Semua Kepegawaian</option>
                      <option value="PNS">Pegawai Negeri Sipil (PNS)</option>
                      <option value="PPPK">Pegawai Pemerintah (PPPK)</option>
                      <option value="GTT (Guru Tidak Tetap)">Honor GTT</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-end text-xs text-slate-400">
                    Menampilkan <span className="font-bold text-blue-500 mx-1">{filteredGTK.length}</span> dari {gtks.length} Pendidik
                  </div>
                </div>

                {/* DATA GTK TABLE */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-x-auto shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-400">
                        <th className="p-4">NUPTK</th>
                        <th className="p-4">NIP</th>
                        <th className="p-4">Nama Lengkap</th>
                        <th className="p-4">Mapel Sertifikasi</th>
                        <th className="p-4">Status Kepegawaian</th>
                        <th className="p-4">TMT Tugas</th>
                        <th className="p-4 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-700">
                      {filteredGTK.length === 0 ? (
                        <tr>
                          <td colSpan="7" className="p-8 text-center text-slate-400">
                            Tidak ditemukan data PTK yang sesuai pencarian.
                          </td>
                        </tr>
                      ) : (
                        filteredGTK.map(gtk => (
                          <tr key={gtk.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20">
                            <td className="p-4 font-mono text-slate-600">{gtk.nuptk || '-'}</td>
                            <td className="p-4 font-mono text-slate-500">{gtk.nip || '-'}</td>
                            <td className="p-4">
                              <span className="font-bold block">{gtk.nama}</span>
                              <span className="text-[10px] text-slate-400 block font-medium">NIK: {gtk.nik || 'KOSONG'}</span>
                            </td>
                            <td className="p-4 font-semibold">{gtk.mapel_sertifikasi || '-'}</td>
                            <td className="p-4">
                              <span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-[10px] font-bold">
                                {gtk.status_kepegawaian} {gtk.golongan !== "-" ? `(${gtk.golongan})` : ""}
                              </span>
                            </td>
                            <td className="p-4">{gtk.tmt}</td>
                            <td className="p-4 text-right space-x-1 whitespace-nowrap">
                              <button 
                                onClick={() => openEditGTK(gtk)}
                                className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-blue-600"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => {
                                  setSelectedItem({ id: gtk.id, name: gtk.nama, type: 'GTK' });
                                  setModalType('CONFIRM_DELETE');
                                }}
                                className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700 text-rose-600"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ======================================= */}
            {/* 5. SINKRONISASI DAPODIK & EMIS */}
            {/* ======================================= */}
            {activeMenu === "sync" && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* AKSI PANEL */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-6 md:col-span-1">
                  <div>
                    <h3 className="text-sm font-bold uppercase text-slate-400">Sinkronisasi Satu Atap</h3>
                    <h4 className="text-lg font-bold">Dapodikdasmen x EMIS</h4>
                  </div>
                  
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Sistem ini terhubung langsung secara online dengan web service Kemdikbudristek (Dapodik) dan Kemenag (EMIS) melalui jalur REST API terenkripsi. Sebelum melakukan sinkronisasi, pastikan isu validasi di halaman dashboard sudah nol agar data tidak ditolak sistem pusat.
                  </p>

                  <div className="p-4 bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900 rounded-lg space-y-2 text-xs">
                    <p className="font-bold text-blue-800 dark:text-blue-300">Ringkasan Data Siap Kirim:</p>
                    <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                      <li>Sekolah: {sekolah.nama}</li>
                      <li>Siswa Aktif: {pesertaDidiks.filter(p => p.status === 'AKTIF').length} Orang</li>
                      <li>Pendidik: {gtks.length} Orang</li>
                      <li>Rombongan Belajar: {rombels.length} Kelas</li>
                    </ul>
                  </div>

                  <button
                    onClick={handleSinkronisasiDapodik}
                    disabled={isSyncing}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
                    {isSyncing ? 'Mentransfer Data...' : 'Mulai Proses Sinkronisasi'}
                  </button>
                </div>

                {/* RIWAYAT PANEL */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4 md:col-span-2">
                  <h3 className="font-bold text-base">Riwayat Transmisi Sinkronisasi</h3>
                  <div className="space-y-3">
                    {syncHistory.map((sh, idx) => (
                      <div key={idx} className="p-4 border rounded-xl border-slate-200 dark:border-slate-700 flex justify-between items-center bg-slate-50/30">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-xs">{sh.tanggal}</span>
                            <span className="bg-emerald-100 text-emerald-800 px-2 py-0.2 rounded text-[9px] font-bold">SUKSES</span>
                          </div>
                          <p className="text-xs text-slate-500">
                            Berhasil mengirimkan {sh.record} objek data relasi. Diunggah oleh: <strong className="text-blue-600">{sh.operator}</strong>
                          </p>
                        </div>
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* ======================================= */}
            {/* 6. AUDIT LOGS */}
            {/* ======================================= */}
            {activeMenu === "audit" && (
              <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-lg font-bold">Audit Log Keamanan & Perubahan Data</h3>
                    <p className="text-xs text-slate-400">Pencatatan aktivitas perubahan data krusial secara real-time</p>
                  </div>
                  <button 
                    onClick={() => {
                      setAuditLogs(INITIAL_AUDIT_LOG);
                      addToast("Daftar log audit di-reset ke data default simulasi.", "info");
                    }}
                    className="text-xs text-rose-600 font-semibold hover:underline"
                  >
                    Reset Logs
                  </button>
                </div>

                <div className="space-y-3">
                  {auditLogs.map((log) => {
                    const userMatched = users.find(u => u.id === log.user_id)?.nama || "Operator";
                    return (
                      <div key={log.id} className="p-4 border rounded-xl border-slate-200 dark:border-slate-700 text-xs space-y-2 hover:shadow-xs transition-shadow">
                        <div className="flex justify-between items-center text-slate-400">
                          <div className="flex items-center gap-2">
                            <span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded text-[10px] font-bold font-mono">
                              {log.id}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[9px] font-black ${
                              log.aksi === 'INSERT' ? 'bg-emerald-100 text-emerald-800' : (log.aksi === 'UPDATE' || log.aksi === 'BULK_UPDATE' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800')
                            }`}>
                              {log.aksi}
                            </span>
                          </div>
                          <span>Waktu: <strong>{log.created_at}</strong></span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-slate-500 font-semibold">Tabel Relasi: <span className="text-slate-800 dark:text-slate-100 font-bold">{log.tabel}</span></p>
                            <p className="text-slate-500 font-semibold">Pelaku: <span className="text-slate-800 dark:text-slate-100 font-bold">{userMatched}</span></p>
                          </div>
                          <div>
                            <p className="text-[11px] text-slate-400">Rincian Data Baru:</p>
                            <pre className="bg-slate-50 dark:bg-slate-900 p-2 rounded text-[10px] font-mono whitespace-pre-wrap truncate text-slate-700 dark:text-slate-300">{log.new_data}</pre>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ======================================= */}
            {/* 7. INPUT NILAI MURID (GURU DASHBOARD) */}
            {/* ======================================= */}
            {activeMenu === "input-nilai" && (
              <div className="space-y-4">
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4">
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    Penilaian Hasil Belajar Peserta Didik (Kurikulum Merdeka)
                  </h3>
                  
                  {/* PILIH KELAS & MAPEL */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Rombongan Belajar (Kelas)</label>
                      <select
                        value={guruSelectedRombel}
                        onChange={(e) => setGuruSelectedRombel(e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      >
                        {rombels.map(r => (
                          <option key={r.id} value={r.id}>{r.nama}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Mata Pelajaran Diampu</label>
                      <select
                        value={guruSelectedMapel}
                        onChange={(e) => setGuruSelectedMapel(e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      >
                        <option value="Matematika">Matematika</option>
                        <option value="Bahasa Indonesia">Bahasa Indonesia</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Jenis Penilaian</label>
                      <select
                        value={guruSelectedJenisNilai}
                        onChange={(e) => setGuruSelectedJenisNilai(e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      >
                        <option value="HARIAN">Asesmen Formatif (Harian)</option>
                        <option value="UTS">Asesmen Sumatif Tengah Semester (UTS)</option>
                        <option value="UAS">Asesmen Sumatif Akhir Semester (UAS)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* TABEL INPUT MASSAL */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-400">
                        <th className="p-4">NISN</th>
                        <th className="p-4">Nama Lengkap</th>
                        <th className="p-4 w-48">Nilai Angka (0-100)</th>
                        <th className="p-4">Predikat / Huruf</th>
                        <th className="p-4">Status Kelulusan KKM (70)</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-700">
                      {guruRombelStudents.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="p-8 text-center text-slate-400">
                            Tidak ada peserta didik aktif di rombel ini.
                          </td>
                        </tr>
                      ) : (
                        guruRombelStudents.map(student => {
                          const valScore = tempScores[student.id];
                          const predikat = convertAngkaKeHuruf(valScore);
                          
                          return (
                            <tr key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20">
                              <td className="p-4 font-mono text-slate-500">{student.nisn}</td>
                              <td className="p-4 font-bold">{student.nama}</td>
                              <td className="p-4">
                                <input 
                                  type="number"
                                  min="0"
                                  max="100"
                                  placeholder="Contoh: 85"
                                  value={valScore || ""}
                                  onChange={(e) => {
                                    const value = e.target.value;
                                    setTempScores(prev => ({
                                      ...prev,
                                      [student.id]: value === "" ? "" : Number(value)
                                    }));
                                  }}
                                  className="w-32 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 font-semibold"
                                />
                              </td>
                              <td className="p-4 font-black text-blue-600 dark:text-blue-400">{predikat}</td>
                              <td className="p-4">
                                {valScore !== "" && valScore !== undefined ? (
                                  Number(valScore) >= 70 ? (
                                    <span className="text-emerald-500 font-bold">✓ TUNTAS</span>
                                  ) : (
                                    <span className="text-rose-500 font-bold">✗ PERLU REMEDIAL</span>
                                  )
                                ) : (
                                  <span className="text-slate-400 font-semibold">Belum Diisi</span>
                                )}
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>

                  {/* TOMBOL SIMPAN MASSAL */}
                  <div className="p-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50/50 flex justify-between items-center">
                    <p className="text-xs text-slate-400">Asesmen otomatis mengonversi Nilai Angka menjadi Predikat Nasional A - D.</p>
                    <button 
                      onClick={handleBulkSaveNilai}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg flex items-center gap-2 shadow-sm"
                    >
                      <Save className="w-4 h-4" />
                      Simpan Seluruh Nilai
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ======================================= */}
            {/* 8. ABSENSI HARIAN (GURU DASHBOARD) */}
            {/* ======================================= */}
            {activeMenu === "absensi-harian" && (
              <div className="space-y-4">
                <div className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4">
                  <h3 className="font-bold text-base flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-blue-600" />
                    Presensi Kehadiran Siswa Harian
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Rombongan Belajar (Kelas)</label>
                      <select
                        value={guruSelectedRombel}
                        onChange={(e) => setGuruSelectedRombel(e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      >
                        {rombels.map(r => (
                          <option key={r.id} value={r.id}>{r.nama}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Pilih Tanggal</label>
                      <input 
                        type="date"
                        value={guruAbsenTanggal}
                        onChange={(e) => setGuruAbsenTanggal(e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* TABEL PRESENSI */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-400">
                        <th className="p-4">Nama Murid</th>
                        <th className="p-4 text-center">Hadir (H)</th>
                        <th className="p-4 text-center">Sakit (S)</th>
                        <th className="p-4 text-center">Izin (I)</th>
                        <th className="p-4 text-center">Alfa (A)</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-700">
                      {guruRombelStudents.length === 0 ? (
                        <tr>
                          <td colSpan="5" className="p-8 text-center text-slate-400">
                            Tidak ada siswa aktif.
                          </td>
                        </tr>
                      ) : (
                        guruRombelStudents.map(student => {
                          const currentStatus = tempAbsensi[student.id] || "H";
                          return (
                            <tr key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20">
                              <td className="p-4 font-bold">{student.nama}</td>
                              <td className="p-4 text-center">
                                <input 
                                  type="radio" 
                                  name={`absen-${student.id}`} 
                                  checked={currentStatus === "H"}
                                  onChange={() => setTempAbsensi(prev => ({ ...prev, [student.id]: "H" }))}
                                  className="w-4 h-4 text-blue-600 cursor-pointer"
                                />
                              </td>
                              <td className="p-4 text-center">
                                <input 
                                  type="radio" 
                                  name={`absen-${student.id}`} 
                                  checked={currentStatus === "S"}
                                  onChange={() => setTempAbsensi(prev => ({ ...prev, [student.id]: "S" }))}
                                  className="w-4 h-4 text-amber-600 cursor-pointer"
                                />
                              </td>
                              <td className="p-4 text-center">
                                <input 
                                  type="radio" 
                                  name={`absen-${student.id}`} 
                                  checked={currentStatus === "I"}
                                  onChange={() => setTempAbsensi(prev => ({ ...prev, [student.id]: "I" }))}
                                  className="w-4 h-4 text-sky-600 cursor-pointer"
                                />
                              </td>
                              <td className="p-4 text-center">
                                <input 
                                  type="radio" 
                                  name={`absen-${student.id}`} 
                                  checked={currentStatus === "A"}
                                  onChange={() => setTempAbsensi(prev => ({ ...prev, [student.id]: "A" }))}
                                  className="w-4 h-4 text-rose-600 cursor-pointer"
                                />
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>

                  <div className="p-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50/50 flex justify-end">
                    <button 
                      onClick={handleSaveBulkAbsensi}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg flex items-center gap-2 shadow-sm"
                    >
                      <Save className="w-4 h-4" />
                      Simpan Kehadiran
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ======================================= */}
            {/* 9. JURNAL MENGAJAR (EMIS GTK GURU) */}
            {/* ======================================= */}
            {activeMenu === "jurnal-mengajar" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* FORM INPUT JURNAL */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4 lg:col-span-1">
                  <div>
                    <h3 className="text-base font-bold">Laporkan Jurnal Pembelajaran EMIS</h3>
                    <p className="text-xs text-slate-400">Sinkronisasi aktivitas mingguan guru pengajar kementerian</p>
                  </div>

                  <form onSubmit={handleSimpanJurnal} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Tanggal</label>
                      <input 
                        type="date"
                        value={jurnalForm.tanggal}
                        onChange={(e) => handleJurnalChange("tanggal", e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Jam Mengajar Ke-</label>
                      <input 
                        type="text"
                        placeholder="Contoh: 1-2 atau 3-5"
                        value={jurnalForm.jam_ke}
                        onChange={(e) => handleJurnalChange("jam_ke", e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Materi Pembelajaran (Dapodik)</label>
                      <textarea
                        rows="3"
                        placeholder="Isikan topik pokok bahasan hari ini..."
                        value={jurnalForm.materi}
                        onChange={(e) => handleJurnalChange("materi", e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      ></textarea>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Metode & Strategi (EMIS)</label>
                      <input 
                        type="text"
                        value={jurnalForm.metode}
                        onChange={(e) => handleJurnalChange("metode", e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Media / Alat Bantu Ajar</label>
                      <input 
                        type="text"
                        value={jurnalForm.media}
                        onChange={(e) => handleJurnalChange("media", e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-400 mb-1">Bentuk Evaluasi / Penilaian</label>
                      <input 
                        type="text"
                        value={jurnalForm.penilaian}
                        onChange={(e) => handleJurnalChange("penilaian", e.target.value)}
                        className="w-full text-xs p-2 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none"
                      />
                    </div>

                    <p className="text-[10px] text-amber-500 italic">★ Draft disimpan otomatis di peramban lokal komputer Anda.</p>

                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg text-xs"
                    >
                      Kirim Jurnal Harian EMIS
                    </button>
                  </form>
                </div>

                {/* DAFTAR JURNAL GURU */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4 lg:col-span-2">
                  <h3 className="font-bold text-base">Riwayat Aktivitas Jurnal Mengajar Anda</h3>
                  
                  <div className="space-y-4">
                    {jurnals.filter(j => j.guru_id === matchedGtk.id).length === 0 ? (
                      <p className="text-xs text-slate-400 text-center p-8">Belum ada aktivitas jurnal yang dilaporkan.</p>
                    ) : (
                      jurnals.filter(j => j.guru_id === matchedGtk.id).map((j, idx) => (
                        <div key={j.id || idx} className="p-4 border rounded-xl border-slate-200 dark:border-slate-700 space-y-2 bg-slate-50/20">
                          <div className="flex justify-between items-center text-xs text-slate-400">
                            <span className="font-bold">Tanggal: {j.tanggal}</span>
                            <span>Jam Ke: <strong>{j.jam_ke}</strong></span>
                          </div>
                          
                          <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{j.materi}</p>
                          
                          <div className="grid grid-cols-2 gap-4 text-xs pt-2 border-t border-dashed border-slate-200 dark:border-slate-700">
                            <div>
                              <p className="text-slate-400">Metode:</p>
                              <p className="font-semibold">{j.metode}</p>
                            </div>
                            <div>
                              <p className="text-slate-400">Media & Penilaian:</p>
                              <p className="font-semibold text-blue-600 dark:text-blue-400">{j.media || 'Presentasi'} / {j.penilaian || 'Tugas'}</p>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

              </div>
            )}

            {/* ======================================= */}
            {/* 10. RAPOR & NILAI SAYA (SISWA DASHBOARD) */}
            {/* ======================================= */}
            {activeMenu === "lihat-nilai" && (
              <div className="space-y-6">
                
                {/* GRAFIK PERKEMBANGAN NILAI */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4">
                  <h3 className="font-bold text-base">Grafik Perkembangan Kompetensi Mapel</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={siswaNilaiDaftar}
                        margin={{ top: 10, right: 30, left: -20, bottom: 0 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="mapel" stroke="#888888" fontSize={12} />
                        <YAxis stroke="#888888" fontSize={12} domain={[0, 100]} />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="rata" stroke="#3b82f6" strokeWidth={3} name="Rata-Rata Nilai Rapot" />
                        <Line type="monotone" dataKey="harian" stroke="#10b981" strokeDasharray="5 5" name="Asesmen Harian" />
                        <Line type="monotone" dataKey="uas" stroke="#f59e0b" strokeDasharray="5 5" name="Sumatif Akhir" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* DAFTAR NILAI & TOMBOL RAPOT */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
                  <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-sm">Transkrip Nilai Akademik Semester Ganjil</h4>
                      <p className="text-xs text-slate-400">Rincian nilai capaian pembelajaran per-mapel</p>
                    </div>
                    <button 
                      onClick={() => setModalType('DETAIL_RAPOR')}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-lg flex items-center gap-2 shadow-xs"
                    >
                      <Printer className="w-4 h-4" />
                      Cetak Rapor Digital PDF
                    </button>
                  </div>

                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold text-slate-400">
                        <th className="p-4">Mata Pelajaran</th>
                        <th className="p-4">Nilai Harian</th>
                        <th className="p-4">UTS / STS</th>
                        <th className="p-4">UAS / SAS</th>
                        <th className="p-4">Rerata Akhir</th>
                        <th className="p-4">Predikat Huruf</th>
                      </tr>
                    </thead>
                    <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-700">
                      {siswaNilaiDaftar.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20">
                          <td className="p-4 font-bold">{item.mapel}</td>
                          <td className="p-4 font-mono">{item.harian || '-'}</td>
                          <td className="p-4 font-mono">{item.uts || '-'}</td>
                          <td className="p-4 font-mono">{item.uas || '-'}</td>
                          <td className="p-4 font-bold font-mono text-blue-600 dark:text-blue-400">{item.rata}</td>
                          <td className="p-4">
                            <span className="bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded font-black text-[10px]">
                              {item.huruf}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              </div>
            )}

            {/* ======================================= */}
            {/* 11. PRESENSI SAYA (SISWA DASHBOARD) */}
            {/* ======================================= */}
            {activeMenu === "absensi-siswa" && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* CALENDAR SIMULATION CARD */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4 lg:col-span-2">
                  <h3 className="font-bold text-base">Rekapitulasi Absensi Tanggal Kegiatan Belajar</h3>
                  
                  <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-xl">
                    <p className="text-xs font-semibold text-slate-500 mb-4">Hari Efektif Belajar Minggu Ini (Juni 2026):</p>
                    <div className="grid grid-cols-5 gap-3 text-center">
                      <div className="p-3 bg-emerald-100 text-emerald-800 rounded-lg">
                        <span className="block font-bold text-xs">Senin</span>
                        <span className="block text-lg font-black font-mono">15</span>
                        <span className="text-[10px] font-bold">Hadir</span>
                      </div>
                      <div className="p-3 bg-emerald-100 text-emerald-800 rounded-lg">
                        <span className="block font-bold text-xs">Selasa</span>
                        <span className="block text-lg font-black font-mono">16</span>
                        <span className="text-[10px] font-bold">Hadir</span>
                      </div>
                      <div className="p-3 bg-slate-100 text-slate-500 rounded-lg">
                        <span className="block font-bold text-xs">Rabu</span>
                        <span className="block text-lg font-black font-mono">17</span>
                        <span className="text-[10px] font-bold">Libur</span>
                      </div>
                      <div className="p-3 bg-slate-100 text-slate-500 rounded-lg">
                        <span className="block font-bold text-xs">Kamis</span>
                        <span className="block text-lg font-black font-mono">18</span>
                        <span className="text-[10px] font-bold">-</span>
                      </div>
                      <div className="p-3 bg-slate-100 text-slate-500 rounded-lg">
                        <span className="block font-bold text-xs">Jumat</span>
                        <span className="block text-lg font-black font-mono">19</span>
                        <span className="text-[10px] font-bold">-</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* SUMMARY STATS DONUT / PIE CHART */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-sm">Persentase Absensi Bulanan</h3>
                    <p className="text-xs text-slate-400">Akumulasi presensi semester berjalan</p>
                  </div>
                  
                  <div className="h-44 flex items-center justify-center">
                    <PieChart width={200} height={200}>
                      <Pie
                        data={[
                          { name: 'Hadir', value: siswaAbsensiStats.H || 1 },
                          { name: 'Sakit', value: siswaAbsensiStats.S },
                          { name: 'Izin', value: siswaAbsensiStats.I },
                          { name: 'Alfa', value: siswaAbsensiStats.A },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#10b981" />
                        <Cell fill="#f59e0b" />
                        <Cell fill="#0ea5e9" />
                        <Cell fill="#ef4444" />
                      </Pie>
                    </PieChart>
                  </div>

                  <div className="grid grid-cols-4 gap-1 text-center text-xs border-t pt-2 border-slate-100 dark:border-slate-700">
                    <div>
                      <span className="block text-emerald-500 font-bold">H</span>
                      <span>{siswaAbsensiStats.H}</span>
                    </div>
                    <div>
                      <span className="block text-amber-500 font-bold">S</span>
                      <span>{siswaAbsensiStats.S}</span>
                    </div>
                    <div>
                      <span className="block text-sky-500 font-bold">I</span>
                      <span>{siswaAbsensiStats.I}</span>
                    </div>
                    <div>
                      <span className="block text-rose-500 font-bold">A</span>
                      <span>{siswaAbsensiStats.A}</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        </main>
      </div>

      {/* ======================================= */}
      {/* MODAL DIALOGS CONTROL AREA */}
      {/* ======================================= */}

      {/* 1. ADD / EDIT PESERTA DIDIK MODAL */}
      {(modalType === 'ADD_PD' || modalType === 'EDIT_PD') && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-up">
            
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                {modalType === 'ADD_PD' ? 'Tambah Data Murid Baru (Dapodik)' : 'Perbarui Profil Peserta Didik'}
              </h3>
              <button onClick={() => setModalType(null)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePD} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">NISN (10 Digit)*</label>
                  <input 
                    type="text" 
                    maxLength="10"
                    placeholder="Contoh: 0098234123"
                    value={formPD.nisn}
                    onChange={(e) => setFormPD({ ...formPD, nisn: e.target.value })}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">NIK (16 Digit)*</label>
                  <input 
                    type="text" 
                    maxLength="16"
                    placeholder="Contoh: 3204111202090001"
                    value={formPD.nik}
                    onChange={(e) => setFormPD({ ...formPD, nik: e.target.value })}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Nama Lengkap Siswa*</label>
                  <input 
                    type="text" 
                    placeholder="Nama sesuai Akta Kelahiran..."
                    value={formPD.nama}
                    onChange={(e) => setFormPD({ ...formPD, nama: e.target.value })}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Jenis Kelamin</label>
                  <select
                    value={formPD.jk}
                    onChange={(e) => setFormPD({ ...formPD, jk: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  >
                    <option value="L">Laki-Laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Tanggal Lahir</label>
                  <input 
                    type="date" 
                    value={formPD.tgl_lahir}
                    onChange={(e) => setFormPD({ ...formPD, tgl_lahir: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Agama</label>
                  <select
                    value={formPD.agama}
                    onChange={(e) => setFormPD({ ...formPD, agama: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  >
                    <option value="Islam">Islam</option>
                    <option value="Kristen">Kristen</option>
                    <option value="Katolik">Katolik</option>
                    <option value="Hindu">Hindu</option>
                    <option value="Budha">Budha</option>
                    <option value="Konghucu">Konghucu</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Pemetaan Rombel Kelas</label>
                  <select
                    value={formPD.rombel_id}
                    onChange={(e) => setFormPD({ ...formPD, rombel_id: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  >
                    <option value="">-- Belum Masuk Rombel --</option>
                    {rombels.map(r => (
                      <option key={r.id} value={r.id}>{r.nama}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Nomor Kartu Keluarga (KK)</label>
                  <input 
                    type="text" 
                    value={formPD.no_kk}
                    onChange={(e) => setFormPD({ ...formPD, no_kk: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Nama Ibu Kandung</label>
                  <input 
                    type="text" 
                    value={formPD.nama_ibu}
                    onChange={(e) => setFormPD({ ...formPD, nama_ibu: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Alamat Tinggal</label>
                  <textarea 
                    rows="2"
                    value={formPD.alamat}
                    onChange={(e) => setFormPD({ ...formPD, alamat: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  ></textarea>
                </div>

              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button 
                  type="button" 
                  onClick={() => setModalType(null)}
                  className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Simpan Data Siswa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. ADD / EDIT GTK MODAL */}
      {(modalType === 'ADD_GTK' || modalType === 'EDIT_GTK') && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scale-up">
            
            <div className="p-6 border-b border-slate-100 dark:border-slate-700 flex justify-between items-center">
              <h3 className="text-base font-bold flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-blue-600" />
                {modalType === 'ADD_GTK' ? 'Tambah Guru / Tenaga Pendidik (EMIS)' : 'Perbarui Data Guru (GTK)'}
              </h3>
              <button onClick={() => setModalType(null)} className="p-1 rounded hover:bg-slate-100 dark:hover:bg-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveGTK} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">NUPTK (16 Digit)*</label>
                  <input 
                    type="text" 
                    maxLength="16"
                    placeholder="Wajib 16 digit angka..."
                    value={formGTK.nuptk}
                    onChange={(e) => setFormGTK({ ...formGTK, nuptk: e.target.value })}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">NIP (Pegawai)*</label>
                  <input 
                    type="text" 
                    placeholder="Isi '-' jika Non-PNS..."
                    value={formGTK.nip}
                    onChange={(e) => setFormGTK({ ...formGTK, nip: e.target.value })}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 font-mono"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Nama Lengkap & Gelar*</label>
                  <input 
                    type="text" 
                    placeholder="Nama Lengkap Beserta Gelar Akademik..."
                    value={formGTK.nama}
                    onChange={(e) => setFormGTK({ ...formGTK, nama: e.target.value })}
                    required
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Mata Pelajaran Sertifikasi</label>
                  <input 
                    type="text" 
                    value={formGTK.mapel_sertifikasi}
                    onChange={(e) => setFormGTK({ ...formGTK, mapel_sertifikasi: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Status Kepegawaian</label>
                  <select
                    value={formGTK.status_kepegawaian}
                    onChange={(e) => setFormGTK({ ...formGTK, status_kepegawaian: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  >
                    <option value="PNS">Pegawai Negeri Sipil (PNS)</option>
                    <option value="PPPK">Pegawai Pemerintah Non-PNS (PPPK)</option>
                    <option value="GTT (Guru Tidak Tetap)">GTT (Guru Tidak Tetap)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Golongan Ruang</label>
                  <input 
                    type="text" 
                    placeholder="Contoh: III/a, III/c, -"
                    value={formGTK.golongan}
                    onChange={(e) => setFormGTK({ ...formGTK, golongan: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">TMT Mulai Tugas Kerja</label>
                  <input 
                    type="date" 
                    value={formGTK.tmt}
                    onChange={(e) => setFormGTK({ ...formGTK, tmt: e.target.value })}
                    className="w-full bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-2 text-xs focus:outline-none"
                  />
                </div>

              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-700">
                <button 
                  type="button" 
                  onClick={() => setModalType(null)}
                  className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Batal
                </button>
                <button 
                  type="submit" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Simpan Data GTK
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 3. CONFIRM DELETE MODAL (SOFT DELETE INTEGRATION) */}
      {modalType === 'CONFIRM_DELETE' && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 max-w-sm w-full p-6 space-y-4 shadow-2xl animate-scale-up">
            <div className="flex items-center gap-3 text-rose-500">
              <AlertTriangle className="w-8 h-8" />
              <h3 className="text-base font-bold">Konfirmasi Penonaktifan Data</h3>
            </div>
            
            <p className="text-xs text-slate-500 leading-relaxed">
              Apakah Anda yakin ingin menonaktifkan data <strong className="text-slate-800 dark:text-slate-100">{selectedItem?.name}</strong>? Untuk siswa, status akan berubah menjadi <span className="font-bold text-rose-600">NON-AKTIF</span> (soft delete) untuk menjaga konsistensi rekapitulasi data akademik lama.
            </p>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-700">
              <button 
                onClick={() => setModalType(null)}
                className="bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 px-4 py-2 rounded-lg text-xs font-bold"
              >
                Batal
              </button>
              <button 
                onClick={handleDeleteItem}
                className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2 rounded-lg text-xs font-bold"
              >
                Non-Aktifkan Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 4. DETAIL RAPOR DIGITAL PRINT PREVIEW MODAL */}
      {modalType === 'DETAIL_RAPOR' && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 rounded-xl max-w-3xl w-full max-h-[95vh] overflow-y-auto shadow-2xl animate-scale-up">
            
            {/* BAR PREVIEW */}
            <div className="p-4 bg-slate-100 dark:bg-slate-800 border-b flex justify-between items-center">
              <h3 className="text-sm font-bold flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <Printer className="w-4 h-4" />
                Cetak Hasil Evaluasi Belajar - PDF Rapor Preview
              </h3>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    window.print();
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3 py-1.5 rounded flex items-center gap-1"
                >
                  <Printer className="w-3.5 h-3.5" /> Cetak Rapor
                </button>
                <button onClick={() => setModalType(null)} className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* RAPOR CONTENT SHEET */}
            <div className="p-8 space-y-6 bg-white text-slate-900 max-w-[210mm] mx-auto min-h-[297mm]">
              
              {/* HEADER RAPOR KOP SEKOLAH */}
              <div className="text-center space-y-1 border-b-4 border-double border-slate-900 pb-4">
                <h1 className="text-lg font-black uppercase tracking-wider">Pemerintah Kota Pintar</h1>
                <h2 className="text-base font-bold uppercase">Dinas Pendidikan Pemuda & Olahraga</h2>
                <h3 className="text-md font-bold uppercase text-blue-800">SMP Negeri 1 Madani</h3>
                <p className="text-[10px] text-slate-500 italic">Alamat: Jl. Pendidikan No. 45, Kecamatan Cerdas, Kota Pintar | NPSN: 20103241</p>
              </div>

              {/* IDENTITAS SISWA SHEET */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <p>Nama Peserta Didik : <strong>{matchedSiswa.nama}</strong></p>
                  <p>Nomor Induk / NISN : <strong>0098234123 / {matchedSiswa.nisn}</strong></p>
                  <p>Rombongan Belajar : <strong>{siswaRombel.nama}</strong></p>
                </div>
                <div className="space-y-1 text-right">
                  <p>Tahun Ajaran : <strong>{sekolah.tahun_ajaran_aktif}</strong></p>
                  <p>Kelas / Semester : <strong>7 (Tujuh) / Ganjil</strong></p>
                  <p>Kurikulum : <strong>{siswaRombel.kurikulum}</strong></p>
                </div>
              </div>

              {/* TABEL NILAI */}
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase border-b pb-1">Capaian Hasil Belajar Siswa (Kognitif)</p>
                <table className="w-full text-xs text-left border-collapse border border-slate-400">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-400">
                      <th className="p-2 border-r border-slate-400 w-12 text-center">No</th>
                      <th className="p-2 border-r border-slate-400">Mata Pelajaran</th>
                      <th className="p-2 border-r border-slate-400 text-center w-24">KKM</th>
                      <th className="p-2 border-r border-slate-400 text-center w-24">Nilai Angka</th>
                      <th className="p-2 text-center w-24">Predikat</th>
                    </tr>
                  </thead>
                  <tbody>
                    {siswaNilaiDaftar.map((item, index) => (
                      <tr key={index} className="border-b border-slate-400">
                        <td className="p-2 border-r border-slate-400 text-center font-mono">{index + 1}</td>
                        <td className="p-2 border-r border-slate-400 font-bold">{item.mapel}</td>
                        <td className="p-2 border-r border-slate-400 text-center">70</td>
                        <td className="p-2 border-r border-slate-400 text-center font-bold font-mono">{item.rata}</td>
                        <td className="p-2 text-center font-black">{item.huruf}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* TABEL EKSTRA & KEHADIRAN */}
              <div className="grid grid-cols-2 gap-6 text-xs">
                
                {/* ABSENSI SUMMARY */}
                <div className="space-y-2">
                  <p className="font-bold border-b pb-1">Ketidakhadiran</p>
                  <table className="w-full border border-slate-400">
                    <tbody>
                      <tr className="border-b border-slate-400">
                        <td className="p-2 border-r border-slate-400">Sakit (S)</td>
                        <td className="p-2 text-center font-bold font-mono">{siswaAbsensiStats.S} Hari</td>
                      </tr>
                      <tr className="border-b border-slate-400">
                        <td className="p-2 border-r border-slate-400">Izin (I)</td>
                        <td className="p-2 text-center font-bold font-mono">{siswaAbsensiStats.I} Hari</td>
                      </tr>
                      <tr>
                        <td className="p-2 border-r border-slate-400">Tanpa Alasan (A)</td>
                        <td className="p-2 text-center font-bold font-mono">{siswaAbsensiStats.A} Hari</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* SIKAP & AKADEMIK SUMMARY */}
                <div className="space-y-2">
                  <p className="font-bold border-b pb-1">Catatan Wali Kelas</p>
                  <div className="p-3 border border-slate-400 rounded h-24 text-[11px] leading-relaxed italic">
                    Ananda {matchedSiswa.nama} menunjukkan kesungguhan yang sangat baik dalam memahami konsep matematika. Pertahankan ketekunan dan pertahankan kehadiran di semester berikutnya!
                  </div>
                </div>

              </div>

              {/* FOOTER SIGNATURE AREA */}
              <div className="grid grid-cols-3 gap-4 text-center text-xs pt-8">
                <div>
                  <p>Orang Tua / Wali Siswa</p>
                  <div className="h-16"></div>
                  <p className="font-bold border-b border-slate-800 inline-block px-4">........................................</p>
                </div>
                <div>
                  <p>Kepala SMPN 1 Madani</p>
                  <div className="h-16 flex items-center justify-center">
                    <span className="text-[9px] text-slate-300 uppercase tracking-widest border border-dashed border-slate-300 p-1">Cap Lembaga Basah</span>
                  </div>
                  <p className="font-bold border-b border-slate-800 inline-block px-4">Drs. H. Mulyadi, M.Pd.</p>
                  <p className="text-[10px] text-slate-400">NIP. 197103121998031003</p>
                </div>
                <div>
                  <p>Kota Pintar, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  <p>Wali Kelas VII-A</p>
                  <div className="h-16"></div>
                  <p className="font-bold border-b border-slate-800 inline-block px-4">{matchedGtk.nama}</p>
                  <p className="text-[10px] text-slate-400">NIP. {matchedGtk.nip}</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}