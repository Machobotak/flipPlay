<?php

namespace Tests\Feature;

use Tests\TestCase;

class FrontendTest extends TestCase
{
    public function test_home_renders_catalog_shell(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('data-page="home"', false)
            ->assertSee('id="media-grid"', false)
            ->assertSee('id="detail-modal"', false);
    }

    public function test_home_renders_catalog_filters_and_pagination(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('id="type-pills"', false)
            ->assertSee('id="genre-filter"', false)
            ->assertSee('id="catalog-pagination"', false);
    }

    public function test_navbar_type_links_carry_filter_from_other_pages(): void
    {
        $this->get('/login')
            ->assertOk()
            ->assertSee('href="'.route('home', ['type' => 'anime']).'#media"', false);
    }

    public function test_login_page_renders_form(): void
    {
        $this->get('/login')
            ->assertOk()
            ->assertSee('data-page="login"', false)
            ->assertSee('id="login-form"', false)
            ->assertSee('id="login-submit"', false);
    }

    public function test_register_page_renders_form(): void
    {
        $this->get('/register')
            ->assertOk()
            ->assertSee('data-page="register"', false)
            ->assertSee('id="register-form"', false)
            ->assertSee('id="register-submit"', false);
    }

    public function test_studio_page_renders_creator_form(): void
    {
        $this->get('/studio')
            ->assertOk()
            ->assertSee('data-page="studio"', false)
            ->assertSee('id="creator-name"', false)
            ->assertSee('id="studio-create"', false)
            ->assertSee('id="confirm-dialog"', false)
            ->assertSee('id="studio-form"', false)
            ->assertSee('data-field-error="thumbnail"', false)
            ->assertSee('id="studio-list"', false);
    }

    public function test_collection_page_renders_grid(): void
    {
        $this->get('/collection')
            ->assertOk()
            ->assertSee('data-page="collection"', false)
            ->assertSee('id="collection-grid"', false)
            ->assertSee('id="collection-pagination"', false)
            ->assertSee('id="detail-modal"', false);
    }

    public function test_profile_menu_links_to_collection_page(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('href="'.route('collection').'"', false);
    }

    public function test_home_links_to_studio_page(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee('href="'.route('studio').'"', false);
    }
}
