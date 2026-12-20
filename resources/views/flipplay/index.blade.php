@extends('flipplay.layout')

@section('title', 'FlipPlay')

@section('page', 'home')

@section('content')
    @include('flipplay.partials.hero')
    @include('flipplay.partials.media')
    @include('flipplay.partials.contact')
@endsection

@section('modals')
    @include('flipplay.partials.modals.detail')
@endsection
