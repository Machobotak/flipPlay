# FlipPlay API

Base URL: `http://localhost:8000/api` (atur lewat `APP_URL`, dan `VITE_API_BASE` di frontend).

Semua endpoint mengembalikan JSON. Endpoint terproteksi memakai header:

```
Authorization: Bearer <token>
Accept: application/json
```

Token didapat dari `POST /auth/login` atau `POST /auth/register`, berlaku `JWT_TTL` menit (default 60), dan di-revoke saat `POST /auth/logout`.

| Simbol Auth | Arti |
|---|---|
| Publik | Tanpa token |
| Bearer | Wajib token JWT yang valid |
| Bearer + `creator` | Wajib token **dan** role `creator` |

Role `user` tidak bisa menulis media; middleware `role:creator` membalas **403**.

## Ringkasan Endpoint

| Method | Endpoint | Auth | Role | Deskripsi |
|---|---|---|---|---|
| POST | `/auth/register` | Publik | — | Registrasi user baru (role `user`), mengembalikan token + user |
| POST | `/auth/login` | Publik | — | Login, mengembalikan token + user |
| POST | `/auth/logout` | Bearer | semua | Revoke token yang sedang dipakai |
| GET | `/auth/me` | Bearer | semua | Profil user yang sedang login |
| GET | `/media` | Publik | — | Daftar media, paginasi + filter `search`, `type`, `genre`, `per_page` (default 10) |
| GET | `/media/genres` | Publik | — | Daftar genre unik (terurut) untuk pill filter |
| GET | `/media/{media}` | Publik | — | Detail media beserta user pemilik koleksi |
| POST | `/media` | Bearer + `creator` | creator | Tambah media (multipart, opsional `thumbnail`) |
| PUT | `/media/{media}` | Bearer + `creator` | creator | Ubah media (JSON atau multipart) |
| PATCH | `/media/{media}` | Bearer + `creator` | creator | Sama dengan PUT |
| DELETE | `/media/{media}` | Bearer + `creator` | creator | Hapus media + file thumbnail |
| GET | `/users` | Publik | — | Daftar user (paginasi 10) |
| GET | `/users/{user}` | Publik | — | Detail user + koleksi media |
| GET | `/users/{user}/collection` | Publik | — | Koleksi media milik user (paginasi 10) |
| POST | `/users/{user}/collection` | Bearer | semua (pemilik) | Tambah media ke koleksi; `user` harus pemilik token (403 lain) |
| DELETE | `/users/{user}/collection/{media}` | Bearer | semua (pemilik) | Hapus media dari koleksi; 404 bila tidak ada |

## Detail Endpoint

### POST /auth/register

```json
{
  "name": "Budi",
  "email": "budi@example.com",
  "password": "secret123",
  "password_confirmation": "secret123"
}
```

`201`:

```json
{
  "message": "Registrasi berhasil.",
  "token": "<jwt>",
  "user": { "id": 1, "name": "Budi", "email": "budi@example.com", "role": "user" }
}
```

Validasi: `email` unik & valid, `password` min 8 + `confirmed`. Field `role` diabaikan.

### POST /auth/login

```json
{ "email": "creator@flipplay.test", "password": "password" }
```

`200` → `{ message, token, user }`. Kredensial salah → `401 { "message": "Email atau password salah." }`.

### POST /auth/logout

Header Bearer. `200 { "message": "Logout berhasil." }`. `jti` token disimpan di `jwt_revoked_tokens`, sehingga token yang sama langsung ditolak pada request berikutnya.

### GET /auth/me

`200` → `{ "data": { id, name, email, role, media_count, created_at } }`.

### GET /media

Query: `search` (judul, `like`), `type` (`anime|movie|series`), `genre`, `per_page` (default 10), `page`.

`200` → resource collection dengan `data`, `meta`, `links`. Item berisi `id, title, type, genre, studio, total_episodes, synopsis, thumbnail, thumbnail_url, users_count, created_at, updated_at`.

`thumbnail_url` adalah URL absolut (`{APP_URL}/storage/media/<file>`) yang bisa langsung dipakai di `<img>`.

### GET /media/genres

`200` → `{ "data": ["Action", "Adventure", "Comedy"] }`.

### POST /media (creator)

`multipart/form-data`:

| Field | Wajib | Aturan |
|---|---|---|
| `title` | ya | unik, max 255 |
| `type` | ya | `anime`, `movie`, `series` |
| `genre` | ya | max 100 |
| `studio` | tidak | max 255 |
| `total_episodes` | tidak | integer 1–10000 |
| `synopsis` | tidak | teks |
| `thumbnail` | tidak | image (jpeg/png/jpg/webp), max 2 MB |

`201` → `{ "data": { ...media } }`.

Di frontend, update dilakukan dengan `POST /media/{id}` + `_method=PUT` agar file ikut terkirim.

### POST/DELETE /users/{user}/collection

Tambah: `{ "media_id": 12 }` → `201` dengan media. Duplikat → `409`. `media_id` tidak ada → `422` (error field `media_id`).
Hapus: `DELETE /users/{user}/collection/{media}` → `200`, atau `404` bila media tidak ada di koleksi.
Keduanya `403` bila `{user}` bukan user pemilik token.

## Format Error

Validasi (`422`):

```json
{
  "message": "Judul media wajib diisi. (and 1 more error)",
  "errors": { "title": ["Judul media wajib diisi."], "genre": ["Genre wajib diisi."] }
}
```

Frontend memetakan `errors[field]` ke elemen `[data-field-error="field"]`, dan `message` sebagai ringkasan.

| Status | Arti di frontend |
|---|---|
| `401` | Sesi berakhir → hapus token, tampilkan pesan, buka `/login` |
| `403` | Role tidak berhak (mis. user menulis media) → pesan galat, halaman tidak crash |
| `422` | Error validasi per field |
| `409` | Media sudah ada di koleksi |
| `5xx` | `message` server ditampilkan sebagai toast |
