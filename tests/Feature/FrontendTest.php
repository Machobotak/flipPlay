<?php

namespace Tests\Feature;

use Tests\TestCase;

class FrontendTest extends TestCase
{
    public function test_root_renders_flipplay_spa_shell(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('id="media-grid"', false)
            ->assertSee('id="login-modal"', false)
            ->assertSee('id="studio-section"', false);
    }
}
