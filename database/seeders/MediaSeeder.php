<?php

namespace Database\Seeders;

use App\Models\Media;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\Client\Pool;
use Illuminate\Http\Client\RequestException;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Throwable;

/**
 * Data dan cover bersumber dari Kitsu (anime), TVMaze (series), dan Wikipedia (movie).
 */
class MediaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $catalog = collect($this->catalog());

        $media = $catalog->map(fn (array $item) => Media::firstOrCreate(
            ['title' => $item['title']],
            collect($item)->except('cover')->all()
        ));

        $this->downloadCovers($media, $catalog->pluck('cover', 'title'));

        User::query()->take(2)->get()
            ->reject(fn (User $user) => $user->media()->exists())
            ->each(fn (User $user) => $user->media()->attach($media->random(2)->pluck('id')->all()));
    }

    /**
     * Download covers for media without a thumbnail. Failures are skipped so
     * seeding still works offline; running the seeder again retries them.
     *
     * @param  Collection<int, Media>  $media
     * @param  Collection<string, string>  $covers
     */
    private function downloadCovers(Collection $media, Collection $covers): void
    {
        $extensions = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];

        $media->whereNull('thumbnail')->chunk(2)->each(function (Collection $chunk) use ($covers, $extensions): void {
            $responses = Http::pool(fn (Pool $pool) => $chunk->map(
                fn (Media $item) => $pool->as((string) $item->id)
                    ->withUserAgent('demo-client/1.0')
                    ->connectTimeout(5)
                    ->timeout(20)
                    ->retry([2000, 5000, 10000], 0, $this->isTransient(...), throw: false)
                    ->get($covers[$item->title])
            )->all());

            foreach ($chunk as $item) {
                $response = $responses[(string) $item->id];
                $extension = $response instanceof Response && $response->successful()
                    ? ($extensions[Str::before($response->header('Content-Type'), ';')] ?? null)
                    : null;

                if ($extension === null) {
                    $this->command?->warn("Cover \"{$item->title}\" gagal diunduh, dilewati.");

                    continue;
                }

                $path = 'media/'.Str::random(40).'.'.$extension;
                Storage::disk('public')->put($path, $response->body());
                $item->update(['thumbnail' => $path]);
            }
        });
    }

    /**
     * Rate limits (429), server errors, and dropped connections are worth retrying.
     */
    private function isTransient(Throwable $exception): bool
    {
        return $exception instanceof ConnectionException
            || ($exception instanceof RequestException
                && ($exception->response->tooManyRequests() || $exception->response->serverError()));
    }

    /**
     * @return list<array{title: string, type: string, genre: string, studio: string, total_episodes: int|null, synopsis: string, cover: string}>
     */
    private function catalog(): array
    {
        $kitsu = 'https://media.kitsu.app/anime/';
        $tvmaze = 'https://static.tvmaze.com/uploads/images/medium_portrait/';
        $wikipedia = 'https://upload.wikimedia.org/wikipedia/en/';

        return [
            [
                'title' => 'One Piece',
                'type' => 'anime',
                'genre' => 'Adventure',
                'studio' => 'Toei Animation',
                'total_episodes' => 1100,
                'synopsis' => 'Perjalanan Monkey D. Luffy menemukan One Piece.',
                'cover' => $kitsu.'poster_images/12/large.jpg',
            ],
            [
                'title' => 'Naruto',
                'type' => 'anime',
                'genre' => 'Action',
                'studio' => 'Studio Pierrot',
                'total_episodes' => 720,
                'synopsis' => 'Kisah Naruto Uzumaki menjadi Hokage.',
                'cover' => $kitsu.'poster_images/1555/large.jpg',
            ],
            [
                'title' => 'Attack on Titan',
                'type' => 'anime',
                'genre' => 'Action',
                'studio' => 'MAPPA',
                'total_episodes' => 87,
                'synopsis' => 'Perjuangan manusia melawan raksasa.',
                'cover' => $kitsu.'poster_images/7442/large.jpg',
            ],
            [
                'title' => 'Demon Slayer: Kimetsu no Yaiba',
                'type' => 'anime',
                'genre' => 'Action',
                'studio' => 'ufotable',
                'total_episodes' => 26,
                'synopsis' => 'Di era Taisho, Tanjiro si penjual arang menemukan keluarganya dibantai iblis. Adiknya, Nezuko, selamat tetapi berubah menjadi iblis.',
                'cover' => $kitsu.'poster_images/41370/large.jpg',
            ],
            [
                'title' => 'Jujutsu Kaisen',
                'type' => 'anime',
                'genre' => 'Supernatural',
                'studio' => 'MAPPA',
                'total_episodes' => 24,
                'synopsis' => 'Demi menyelamatkan temannya dari kutukan, Yuji Itadori menelan jari Ryomen Sukuna dan menampung kutukan itu di dalam jiwanya.',
                'cover' => $kitsu.'42765/poster_image/large-5ce19551c1a6cf995b378205b9149b5c.jpeg',
            ],
            [
                'title' => 'Fullmetal Alchemist: Brotherhood',
                'type' => 'anime',
                'genre' => 'Adventure',
                'studio' => 'Bones',
                'total_episodes' => 64,
                'synopsis' => 'Edward dan Alphonse Elric memahami harga sebenarnya dari hukum pertukaran setara setelah mencoba transmutasi manusia.',
                'cover' => $kitsu.'poster_images/3936/large.jpg',
            ],
            [
                'title' => 'Frieren: Beyond Journey\'s End',
                'type' => 'anime',
                'genre' => 'Fantasy',
                'studio' => 'Madhouse',
                'total_episodes' => 28,
                'synopsis' => 'Bertahun-tahun setelah Raja Iblis dikalahkan, penyihir elf Frieren berhadapan dengan singkatnya usia manusia dan menerima murid baru.',
                'cover' => $kitsu.'46474/poster_image/large-ec9b98dd5fbf8f92532d1edb45f9e882.jpeg',
            ],
            [
                'title' => 'Breaking Bad',
                'type' => 'series',
                'genre' => 'Crime',
                'studio' => 'AMC',
                'total_episodes' => 62,
                'synopsis' => 'Walter White, guru kimia di New Mexico, didiagnosis kanker stadium III dan divonis hanya punya waktu dua tahun.',
                'cover' => $tvmaze.'501/1253519.jpg',
            ],
            [
                'title' => 'Stranger Things',
                'type' => 'series',
                'genre' => 'Horror',
                'studio' => 'Netflix',
                'total_episodes' => 42,
                'synopsis' => 'Hilangnya seorang anak laki-laki membuka misteri eksperimen rahasia, kekuatan supernatural, dan seorang gadis kecil yang aneh.',
                'cover' => $tvmaze.'595/1489169.jpg',
            ],
            [
                'title' => 'Game of Thrones',
                'type' => 'series',
                'genre' => 'Fantasy',
                'studio' => 'HBO',
                'total_episodes' => 73,
                'synopsis' => 'Diangkat dari novel A Song of Ice and Fire karya George R.R. Martin, di dunia dengan musim dingin yang bisa berlangsung seumur hidup.',
                'cover' => $tvmaze.'498/1245274.jpg',
            ],
            [
                'title' => 'Dark',
                'type' => 'series',
                'genre' => 'Sci-Fi',
                'studio' => 'Netflix',
                'total_episodes' => 26,
                'synopsis' => 'Hilangnya dua anak di sebuah kota di Jerman membongkar kehidupan ganda dan retaknya hubungan empat keluarga.',
                'cover' => $tvmaze.'504/1262352.jpg',
            ],
            [
                'title' => 'Chernobyl',
                'type' => 'series',
                'genre' => 'History',
                'studio' => 'HBO',
                'total_episodes' => 5,
                'synopsis' => 'Dramatisasi salah satu bencana terburuk akibat manusia dan orang-orang yang berkorban untuk menyelamatkan Eropa.',
                'cover' => $tvmaze.'193/482599.jpg',
            ],
            [
                'title' => 'Inception',
                'type' => 'movie',
                'genre' => 'Sci-Fi',
                'studio' => 'Legendary Pictures',
                'total_episodes' => null,
                'synopsis' => 'Pencuri yang menyusup ke alam bawah sadar ditawari penghapusan catatan kriminal jika berhasil menanamkan sebuah ide ke pikiran targetnya.',
                'cover' => $wikipedia.'2/2e/Inception_%282010%29_theatrical_poster.jpg',
            ],
            [
                'title' => 'Interstellar',
                'type' => 'movie',
                'genre' => 'Sci-Fi',
                'studio' => 'Legendary Pictures',
                'total_episodes' => null,
                'synopsis' => 'Saat Bumi dilanda gagal panen dan kelaparan, sekelompok astronaut menjelajahi antariksa untuk mencari rumah baru bagi manusia.',
                'cover' => $wikipedia.'b/bc/Interstellar_film_poster.jpg',
            ],
            [
                'title' => 'The Dark Knight',
                'type' => 'movie',
                'genre' => 'Action',
                'studio' => 'Warner Bros. Pictures',
                'total_episodes' => null,
                'synopsis' => 'Batman, Jim Gordon, dan Harvey Dent bersekutu memberantas kejahatan terorganisasi di Gotham, hingga Joker mengacaukan rencana mereka.',
                'cover' => $wikipedia.'1/1c/The_Dark_Knight_%282008_film%29.jpg',
            ],
            [
                'title' => 'Parasite',
                'type' => 'movie',
                'genre' => 'Thriller',
                'studio' => 'Barunson E&A',
                'total_episodes' => null,
                'synopsis' => 'Sebuah keluarga miskin menyusup ke rumah dan kehidupan keluarga kaya.',
                'cover' => $wikipedia.'5/53/Parasite_%282019_film%29.png',
            ],
            [
                'title' => 'Spirited Away',
                'type' => 'movie',
                'genre' => 'Fantasy',
                'studio' => 'Studio Ghibli',
                'total_episodes' => null,
                'synopsis' => 'Chihiro tanpa sengaja memasuki dunia para kami, tempat kedua orang tuanya berubah menjadi babi.',
                'cover' => $wikipedia.'d/db/Spirited_Away_Japanese_poster.png',
            ],
            [
                'title' => 'The Raid',
                'type' => 'movie',
                'genre' => 'Action',
                'studio' => 'PT Merantau Films',
                'total_episodes' => null,
                'synopsis' => 'Pasukan polisi menyerbu blok apartemen milik gembong narkoba di Jakarta, lalu terkepung dan harus bertarung untuk keluar.',
                'cover' => $wikipedia.'9/9a/The_Raid_2011_poster.jpg',
            ],
        ];
    }
}
