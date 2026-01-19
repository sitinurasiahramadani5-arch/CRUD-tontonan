// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

// GANTI DENGAN FIREBASE CONFIG ANDA
const firebaseConfig = {
  apiKey: "AIzaSyD1SzPGurWmohpmdQiXu4fcGoGn9jZEM4s",
  authDomain: "insancemerlang-86b51.firebaseapp.com",
  projectId: "insancemerlang-86b51",
  storageBucket: "insancemerlang-86b51.firebasestorage.app",
  messagingSenderId: "639827268939",
  appId: "1:639827268939:web:d52a83c6d165eb4b0344ce"
}
const app = initializeApp(firebaseConfig)
const db = getFirestore(app)
const siswaCollection = collection(db, "film")

// fungsi untuk menampilkan daftar film dan drama
export async function daftarFilm() {
}

// fungsi untuk menambahkan film atau drama baru
export async function tambahFilm(data) {
  // ambil nilai dari form
  const nis = document.getElementById('judul').value
  const nama = document.getElementById('sinopsis').value
  const kelas = document.getElementById('aktor').value
  
    // tambahkan data ke firestore
  await addDoc(siswaCollection, {
    judul: judul,
    sinopsis: sinopsis,
    aktor: aktor
})

 // alihkan ke halaman daftar siswa
 window.location.href = 'daftar.html'
}

