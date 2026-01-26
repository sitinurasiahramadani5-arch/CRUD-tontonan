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
const filmCollection = collection(db, "film")

// fungsi untuk menampilkan daftar film dan drama
export async function daftarFilm() {
  // ambil snapshot data dari koleksi film
  const snapshot = await getDocs(filmCollection)

  // ambil elemen tabel data
  const tabel = document.getElementById('tabelData')

  // kosongkan isi tabel nya
  tabel.innerHTML = ""

  // loop setiap dokumen dalam snapshot
  snapshot.forEach((doc) => {
    // variabel untuk menyimpan data
    const data = doc.data()
    const id = doc.id

    // buat elemen baris baru
    const baris = document.createElement("tr")

    // buat elemen kolom untuk judul 
    const kolomjudul = document.createElement("td")
    kolomjudul.textContent = data.judul

    // buat elemen untuk kolom sinopsis 
    const kolomsinopsis = document.createElement("td")
    kolomsinopsis.textContent = data.sinopsis

    // buat elemen kolom untuk aktor
    const kolomaktor = document.createElement('td')
    kolomaktor.textContent = data.aktor

    // buat elemen kolom untuk aksi
    const kolomAksi = document.createElement('td')

    // tombol edit
    const tombolEdit = document.createElement('a')
    tombolEdit.textContent = 'Edit'
    tombolEdit.href = 'edit.html?id=' + id
    tombolEdit.className = 'button edit'

    // tombol hapus
    const tombolHapus = document.createElement('button')
    tombolHapus.textContent = 'Hapus'
    tombolHapus.className = 'button delete'
    tombolHapus.onclick = async () => {
      await hapusfilm(id)
    }

    // tambahkan elemen ke dalam kolom aksi
    kolomAksi.appendChild(tombolEdit)
    kolomAksi.appendChild(tombolHapus)

    // tambahkan kolom ke dalam baris
    baris.appendChild(kolomjudul)
    baris.appendChild(kolomsinopsis)
    baris.appendChild(kolomaktor)
    baris.appendChild(kolomAksi)

    // tambahkan baris ke aalam tabel
    tabel.appendChild(baris)

  })
}

// fungsi untuk menambahkan film atau drama baru
export async function tambahFilm(data) {
  // ambil nilai dari form
  const judul = document.getElementById('judul').value
  const sinopsis = document.getElementById('sinopsis').value
  const aktor= document.getElementById('aktor').value
  
    // tambahkan data ke firestore
  await addDoc(filmCollection, {
    judul: judul,
    sinopsis: sinopsis,
    aktor: aktor
})

 // alihkan ke halaman daftar film
 window.location.href = 'daftar.html'
}


export async function hapusfilm(id){
  if (!confirm("yakin ingin menghapus data ini?")) return
  // menghapus dokumen film berdasarkan id
  await deleteDoc(doc(db,"film",id))
  
  // refresh data film
  await daftarfilm()
}

// fungsi untuk mengambil data film berdasarkan id
// agar data ditampilkan di from ubah
export async function ambildatafilm(id) {
  const docRef = doc(db,"film",id)
  const docSnap = await getDoc(docRef)
  
  return await docSnap.data()
}

// fungsi untuk mengubah data film
export async function ubahdatafilm(id,judul,sinopsis, aktor,) {
  await updateDoc(doc(db,"film",id),{
    judul: judul,
    sinopsis:sinopsis,
    aktir:aktor
  })
  
  // alihkan ke halaman daftar film 
  window.location.href = 'daftar.html'
}