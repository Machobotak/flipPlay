<!DOCTYPE html>
<html lang="id" class="scroll-smooth">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>FlipPlay</title>

    @if (file_exists(public_path('build/manifest.json')) || file_exists(public_path('hot')))
        @vite(['resources/css/app.css', 'resources/js/app.js'])
    @endif
</head>

<body class="bg-neutral-950 text-white">
    @include('flipplay.partials.navbar')

    <main>
        @include('flipplay.partials.hero')
        @include('flipplay.partials.media')
        @include('flipplay.partials.studio')
        @include('flipplay.partials.contact')
    </main>

    @include('flipplay.partials.footer')

    @include('flipplay.partials.modals.detail')
    @include('flipplay.partials.modals.login')
    @include('flipplay.partials.modals.register')
    @include('flipplay.partials.toast')
</body>
</html>
