<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateMediaRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                Rule::unique('media', 'title')->ignore($this->route('media')),
            ],
            'type' => ['sometimes', 'required', 'string', Rule::in(['anime', 'movie', 'series'])],
            'genre' => ['sometimes', 'required', 'string', 'max:100'],
            'studio' => ['sometimes', 'nullable', 'string', 'max:255'],
            'total_episodes' => ['sometimes', 'nullable', 'integer', 'min:1', 'max:10000'],
            'synopsis' => ['sometimes', 'nullable', 'string'],
            'thumbnail' => ['sometimes', 'nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'title.required' => 'Judul media wajib diisi.',
            'title.max' => 'Judul media maksimal 255 karakter.',
            'title.unique' => 'Judul media sudah terdaftar.',
            'type.required' => 'Jenis media wajib diisi.',
            'type.in' => 'Jenis media harus salah satu dari: anime, movie, series.',
            'genre.required' => 'Genre wajib diisi.',
            'genre.max' => 'Genre maksimal 100 karakter.',
            'studio.max' => 'Nama studio maksimal 255 karakter.',
            'total_episodes.integer' => 'Total episode harus berupa bilangan bulat.',
            'total_episodes.min' => 'Total episode minimal 1.',
            'total_episodes.max' => 'Total episode maksimal 10000.',
            'thumbnail.image' => 'Thumbnail harus berupa gambar.',
            'thumbnail.mimes' => 'Thumbnail harus berformat jpeg, png, jpg, atau webp.',
            'thumbnail.max' => 'Ukuran thumbnail maksimal 2 MB.',
            'thumbnail.uploaded' => 'Thumbnail gagal diunggah. Pastikan ukurannya maksimal 2 MB.',
        ];
    }
}
