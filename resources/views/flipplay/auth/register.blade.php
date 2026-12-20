@extends('flipplay.layout')

@section('title', 'Daftar · FlipPlay')

@section('page', 'register')

@section('content')
    <section class="grid min-h-dvh pt-16 lg:grid-cols-[1fr_1.1fr]">
        <form id="register-form" class="m-auto w-full max-w-md px-5 py-12">
            <h1 class="text-3xl font-bold tracking-tight">Buat akun</h1>
            <p class="mt-2 text-neutral-300">Simpan judul favoritmu dan buka lagi kapan saja.</p>

            <p id="auth-error" role="alert" class="alert-error mt-6 hidden"></p>

            <div class="mt-7 space-y-5">
                <div>
                    <label for="reg-name" class="field-label">Nama</label>
                    <input id="reg-name" name="name" type="text" required maxlength="255" autocomplete="name" class="field">
                    <p data-field-error="name" class="field-error hidden"></p>
                </div>
                <div>
                    <label for="reg-email" class="field-label">Email</label>
                    <input id="reg-email" name="email" type="email" required maxlength="255" autocomplete="email" class="field">
                    <p data-field-error="email" class="field-error hidden"></p>
                </div>
                @include('flipplay.auth.password', ['id' => 'reg-password', 'name' => 'password', 'label' => 'Password', 'autocomplete' => 'new-password', 'hint' => 'Minimal 8 karakter.'])
                @include('flipplay.auth.password', ['id' => 'reg-password-confirmation', 'name' => 'password_confirmation', 'label' => 'Ulangi password', 'autocomplete' => 'new-password'])
            </div>

            <button id="register-submit" type="submit" class="btn btn-primary mt-7 w-full text-base">Daftar</button>

            <p class="mt-6 text-center text-sm text-neutral-300">
                Sudah punya akun?
                <a href="{{ route('login') }}" class="font-semibold text-orange-400 hover:text-orange-300">Masuk</a>
            </p>
        </form>

        @include('flipplay.auth.panel')
    </section>
@endsection
