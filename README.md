# FlipPlay

Platform hiburan digital (anime, movie, series) — API Laravel + frontend Blade/Tailwind yang dikonsumsi lewat JWT.

Dokumen ini menjelaskan cara menjalankan project dari nol, akun demo, dan struktur kode.

## Stack

| Lapisan | Teknologi |
|---|---|
| Backend | Laravel 13, PHP 8.5 |
| Auth | JWT HS256 (`firebase/php-jwt`), guard `auth:api`, middleware `role:<role>` |
| Database | SQLite (default) atau MySQL |
| Frontend | Blade + Vite + Tailwind CSS v4, JavaScript modul (tanpa framework) |
| Upload | Laravel Filesystem `public` disk (`storage/app/public`) |

## Menjalankan Project

Prasyarat: PHP 8.5+, Composer, Node.js 20+.

```bash
# 1. Dependensi & konfigurasi awal (membuat .env, key, migrasi, storage link, build asset)
composer run setup

# 2. Isi database dengan data contoh + akun demo (cover diunduh, butuh internet)
php artisan db:seed

# 3. Jalankan server Laravel dan Vite sekaligus
composer run dev
```

`composer run dev` menjalankan `php artisan dev` (server, queue listener, dan Vite). Buka <http://localhost:8000>.

Tanpa `composer run dev`, jalankan terpisah:

```bash
php artisan serve          # http://localhost:8000
npm run dev                # Vite dev server + HMR
```

Untuk build produksi aset: `npm run build`.

File upload disajikan lewat `public/storage`. `composer run setup` sudah membuat link-nya; bila setup dilakukan manual atau gambar 404, jalankan:

```bash
php artisan storage:link
```

### Konfigurasi `.env`

| Variabel | Default | Keterangan |
|---|---|---|
| `APP_URL` | `http://localhost:8000` | Dipakai untuk URL file publik (`/storage/...`) |
| `DB_CONNECTION` | `sqlite` | `sqlite` atau `mysql` |
| `DB_DATABASE` | — | Nama database untuk MySQL |
| `JWT_SECRET` | `APP_KEY` | Secret penandatangan token |
| `JWT_TTL` | `60` | Umur token (menit) |
| `JWT_ALGO` | `HS256` | Algoritma JWT |
| `VITE_API_BASE` | `/api` | Base URL API yang dipakai frontend |

Ganti `DB_CONNECTION=mysql` bila memakai MySQL, lalu jalankan `php artisan migrate --seed`.

## Akun Demo

Dibuat oleh `php artisan db:seed` (password semuanya `password`).

| Nama | Email | Role | Akses |
|---|---|---|---|
| Ayub | `ayub@flipplay.test` | `user` | Katalog, koleksi pribadi |
| Creator Studio | `creator@flipplay.test` | `creator` | Katalog + Creator Studio |

Registrasi baru selalu mendapat role `user` (role tidak bisa dikirim dari request).

## Alur Halaman

| Route | Halaman | Guard |
|---|---|---|
| `/` | Katalog media + modal detail | publik |
| `/login` | Form login | publik; pengguna yang sudah login dialihkan ke `/`, kecuali role `user` yang datang dari `/studio` |
| `/register` | Form registrasi | publik |
| `/collection` | Koleksi media milik user yang login. Dibuka dari menu profil di navbar | butuh sesi; tanpa login dialihkan ke `/login` |
| `/studio` | Halaman creator: profil, pencarian, dan CRUD + upload media. Dibuka dari menu profil di navbar | butuh sesi **dan** role `creator`; selain itu dialihkan ke `/login` |

Perilaku sesi:

- Token JWT dan objek user disimpan di `localStorage` (`flipplay_token`, `flipplay_user`).
- Setiap request ke API menyertakan `Authorization: Bearer <token>`.
- Respons 401 pada request terproteksi menghapus sesi lokal, menampilkan pesan "Sesi Anda telah berakhir", lalu membuka `/login`.
- Logout memanggil `POST /api/auth/logout` (token di-revoke di server), lalu menghapus sesi lokal.

## Struktur Frontend

```
resources/
├── css/app.css                  Tailwind v4 entry
├── js/
│   ├── app.js                   entry: pilih modul sesuai data-page halaman
│   ├── api/                     kontrak endpoint (auth, media, collection)
│   ├── controllers/             alur data: auth, katalog, detail, koleksi, studio
│   ├── lib/                     config, http (ApiError), navigation, session, store, dom
│   └── views/                   render markup, toast, modal
└── views/flipplay/
    ├── layout.blade.php         layout bersama
    ├── index.blade.php          halaman katalog
    ├── auth/login.blade.php     halaman login
    ├── auth/register.blade.php  halaman register
    ├── collection.blade.php     halaman koleksi user
    ├── studio.blade.php         halaman Creator Studio
    └── partials/                navbar, hero, media, contact, footer, pagination, modal (detail, form media, konfirmasi), toast
```

## Dokumentasi API

- [`docs/api.md`](docs/api.md) — daftar endpoint (method, auth, role, deskripsi).
- [`docs/flipplay.postman_collection.json`](docs/flipplay.postman_collection.json) — import ke Postman, variabel `base_url` default `http://localhost:8000/api`.

## Testing

```bash
php artisan test --compact          # seluruh suite
php artisan test --filter=MediaEndpointTest
```

## Catatan Implementasi

- Upload thumbnail memakai `FormData` (`multipart/form-data`). Update memakai `POST` + `_method=PUT` karena PHP hanya mengisi `$_FILES` pada `POST`.
- Error validasi Laravel (`errors`) dipetakan ke pesan per field lewat atribut `data-field-error`.
- Filter katalog (`search`, `type`, `genre`) dikirim ke API, bukan difilter di client, dan disimpan di URL (mis. `/?type=anime`).
- `GET /api/media/genres` mengisi pilihan genre, sehingga filter tetap utuh walau halaman katalog dipaginasi.
