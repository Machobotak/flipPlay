<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#0a0a0a">
    <title>@yield('title', 'FlipPlay')</title>

    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @fonts
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif
</head>

<body class="flex min-h-dvh flex-col bg-neutral-950 text-white antialiased" data-page="@yield('page')">
    <a href="#konten" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[80] focus:rounded-full focus:bg-orange-500 focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-neutral-950">Lewati ke konten</a>

    @include('flipplay.partials.navbar')

    <main id="konten" tabindex="-1" class="flex-1 outline-none">
        @yield('content')
    </main>

    @include('flipplay.partials.footer')

    @yield('modals')

    @include('flipplay.partials.toast')
</body>
</html>
