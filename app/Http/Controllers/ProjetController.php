<?php

namespace App\Http\Controllers;

use App\Models\Projet;
use Inertia\Inertia;

class ProjetController extends Controller
{
    public function show()
    {
        $projet = Projet::first();

        return Inertia::render('home', ['projet' => $projet]);
    }
}
