                <div>
                    <label for="{{ $id }}" class="field-label">{{ $label }}</label>
                    <div class="relative">
                        <input id="{{ $id }}" name="{{ $name }}" type="password" required autocomplete="{{ $autocomplete }}" @isset($hint) minlength="8" aria-describedby="{{ $id }}-hint" @endisset class="field pr-20">
                        <button type="button" data-toggle-password="{{ $id }}" aria-label="Tampilkan {{ strtolower($label) }}" aria-pressed="false" class="absolute inset-y-0 right-0 rounded-lg px-3.5 text-sm font-medium text-neutral-300 hover:text-white">Lihat</button>
                    </div>
                    @isset($hint)
                        <p id="{{ $id }}-hint" class="mt-1.5 text-sm text-neutral-400">{{ $hint }}</p>
                    @endisset
                    <p data-field-error="{{ $name }}" class="field-error hidden"></p>
                </div>
