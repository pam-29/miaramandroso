<?php

namespace App\Http\Controllers;

use App\Models\Projet;
use Inertia\Inertia;
use Inertia\Response;

class ProjetController extends Controller
{
    public function show(): Response
    {
        $projet = Projet::first();

        return Inertia::render('home', ['projet' => $projet]);
    }
}
