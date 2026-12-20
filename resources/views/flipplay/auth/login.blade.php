@extends('flipplay.layout')

@section('title', 'Masuk · FlipPlay')

@section('page', 'login')

@section('content')
    <section class="grid min-h-dvh pt-16 lg:grid-cols-[1fr_1.1fr]">
        <form id="login-form" class="m-auto w-full max-w-md px-5 py-12">
            <h1 class="text-3xl font-bold tracking-tight">Masuk</h1>
            <p class="mt-2 text-neutral-300">Buka lagi koleksi yang sudah kamu simpan.</p>

            <p id="auth-error" role="alert" class="alert-error mt-6 hidden"></p>

            <div class="mt-7 space-y-5">
                <div>
                    <label for="login-email" class="field-label">Email</label>
                    <input id="login-email" name="email" type="email" required autocomplete="email" class="field">
                    <p data-field-error="email" class="field-error hidden"></p>
                </div>
                @include('flipplay.auth.password', ['id' => 'login-password', 'name' => 'password', 'label' => 'Password', 'autocomplete' => 'current-password'])
            </div>

            <button id="login-submit" type="submit" class="btn btn-primary mt-7 w-full text-base">Masuk</button>

            <p class="mt-6 text-center text-sm text-neutral-300">
                Belum punya akun?
                <a href="{{ route('register') }}" class="font-semibold text-orange-400 hover:text-orange-300">Daftar</a>
            </p>
        </form>

        @include('flipplay.auth.panel')
    </section>
@endsection
