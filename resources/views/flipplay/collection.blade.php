@extends('flipplay.layout')

@section('title', 'Koleksi Saya · FlipPlay')

@section('page', 'collection')

@section('content')
    <!-- Koleksi user -->
    <section class="container-page min-h-[70dvh] pb-20 pt-28">
        <h1 class="text-3xl font-bold tracking-tight md:text-4xl">Koleksi Saya</h1>
        <p id="collection-total" aria-live="polite" class="mt-2 min-h-6 text-neutral-300"></p>

        <p id="collection-error" role="alert" class="alert-error mt-6 hidden"></p>
        <div id="collection-grid" class="mt-6 grid grid-cols-2 gap-x-4 gap-y-7 transition-opacity sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5"></div>

        <div class="mt-10">
            @include('flipplay.partials.pagination', ['prefix' => 'collection'])
        </div>
    </section>
@endsection

@section('modals')
    @include('flipplay.partials.modals.detail')
@endsection
