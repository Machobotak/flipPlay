@extends('flipplay.layout')

@section('title', 'Creator Studio · FlipPlay')

@section('page', 'studio')

@section('content')
    <!-- Halaman creator -->
    <section id="studio-section" class="container-page min-h-[70dvh] pb-20 pt-28">
        <div class="flex flex-wrap items-end justify-between gap-5">
            <div class="min-w-0">
                <h1 class="text-3xl font-bold tracking-tight md:text-4xl">Creator Studio</h1>
                <p id="creator-identity" class="invisible mt-2 break-words text-neutral-300">Masuk sebagai <span id="creator-name" class="font-medium text-white"></span>, <span id="creator-email"></span></p>
            </div>
            <button id="studio-create" type="button" class="btn btn-primary w-full px-6 sm:w-auto">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" class="h-4 w-4"><path d="M12 5v14M5 12h14" /></svg>
                Tambah media
            </button>
        </div>

        <div class="mt-8 flex flex-wrap items-center gap-3">
            <div class="relative min-w-0 flex-1 sm:max-w-80">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" class="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
                <input id="studio-search" type="search" placeholder="Cari judul" aria-label="Cari judul media" autocomplete="off" class="field pl-10">
            </div>
            <select id="studio-filter-type" aria-label="Filter jenis media" class="field w-auto">
                <option value="">Semua jenis</option>
                <option value="anime">Anime</option>
                <option value="movie">Movie</option>
                <option value="series">Series</option>
            </select>
            <p id="studio-total" aria-live="polite" class="text-sm text-neutral-400 max-sm:w-full sm:ml-auto"></p>
        </div>

        <p id="studio-list-error" role="alert" class="alert-error mt-6 hidden"></p>
        <div id="studio-list" class="mt-5 divide-y divide-white/10 border-y border-white/10 transition-opacity"></div>

        <div class="mt-8">
            @include('flipplay.partials.pagination', ['prefix' => 'studio'])
        </div>
    </section>
@endsection

@section('modals')
    @include('flipplay.partials.modals.media-form')
    @include('flipplay.partials.modals.confirm')
@endsection
