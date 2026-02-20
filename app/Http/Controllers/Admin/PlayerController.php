<?php

namespace App\Http\Controllers\Admin;

use App\Models\Player;
use App\Models\Team;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PlayerController
{
    /**
     * Display players list, optionally filtered by team.
     */
    public function index(Request $request): Response
    {
        $query = Player::query()->with('team');

        if ($request->has('team_id')) {
            $query->where('team_id', $request->team_id);
        }

        return Inertia::render('Admin/Players/Index', [
            'players' => $query->paginate(50),
            'teams' => Team::all(),
            'selectedTeam' => $request->get('team_id'),
        ]);
    }

    /**
     * Show form for creating a new player.
     */
    public function create(): Response
    {
        return Inertia::render('Admin/Players/Create', [
            'teams' => Team::all(),
        ]);
    }

    /**
     * Store a newly created player.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'team_id' => 'required|exists:teams,id',
            'prenom' => 'required|string|max:255',
            'nom' => 'required|string|max:255',
            'numero' => 'required|integer|min:1|max:99',
            'date_naissance' => 'nullable|date',
            'nationalite' => 'nullable|string|max:255',
            'bio' => 'nullable|string',
        ]);

        Player::create($validated);

        return redirect()->route('admin.players.index')
            ->with('success', 'Player created successfully');
    }

    /**
     * Show form for editing a player.
     */
    public function edit(Player $player): Response
    {
        return Inertia::render('Admin/Players/Edit', [
            'player' => $player->load('team'),
            'teams' => Team::all(),
        ]);
    }

    /**
     * Update the specified player.
     */
    public function update(Request $request, Player $player)
    {
        $validated = $request->validate([
            'team_id' => 'required|exists:teams,id',
            'prenom' => 'required|string|max:255',
            'nom' => 'required|string|max:255',
            'numero' => 'required|integer|min:1|max:99',
            'date_naissance' => 'nullable|date',
            'nationalite' => 'nullable|string|max:255',
            'bio' => 'nullable|string',
        ]);

        $player->update($validated);

        return redirect()->route('admin.players.index')
            ->with('success', 'Player updated successfully');
    }

    /**
     * Delete the specified player.
     */
    public function destroy(Player $player)
    {
        $player->delete();

        return redirect()->route('admin.players.index')
            ->with('success', 'Player deleted successfully');
    }
}
