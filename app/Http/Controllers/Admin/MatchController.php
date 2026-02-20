<?php

namespace App\Http\Controllers\Admin;

use App\Models\SportMatch;
use App\Models\Team;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class MatchController
{
    /**
     * Display a listing of matches.
     */
    public function index(): Response
    {
        return Inertia::render('Admin/Matches/Index', [
            'matches' => SportMatch::with(['team1', 'team2'])
                ->orderBy('date_match', 'desc')
                ->paginate(20),
        ]);
    }

    /**
     * Show form for creating a new match.
     */
    public function create(): Response
    {
        return Inertia::render('Admin/Matches/Create', [
            'teams' => Team::all(),
        ]);
    }

    /**
     * Store a newly created match.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'team_1_id' => 'required|exists:teams,id',
            'team_2_id' => 'required|exists:teams,id|different:team_1_id',
            'date_match' => 'required|date|after_or_equal:now',
            'lieu' => 'nullable|string|max:255',
            'notes' => 'nullable|string',
        ]);

        SportMatch::create($validated);

        return redirect()->route('admin.matches.index')
            ->with('success', 'Match created successfully');
    }

    /**
     * Show form for editing a match.
     */
    public function edit(SportMatch $match): Response
    {
        return Inertia::render('Admin/Matches/Edit', [
            'match' => $match->load(['team1', 'team2', 'players']),
            'teams' => Team::all(),
        ]);
    }

    /**
     * Update the specified match.
     */
    public function update(Request $request, SportMatch $match)
    {
        $validated = $request->validate([
            'team_1_id' => 'required|exists:teams,id',
            'team_2_id' => 'required|exists:teams,id|different:team_1_id',
            'date_match' => 'required|date',
            'lieu' => 'nullable|string|max:255',
            'statut' => 'in:planifie,en_cours,termine',
            'score_team_1' => 'nullable|integer|min:0',
            'score_team_2' => 'nullable|integer|min:0',
            'compo_publique' => 'boolean',
            'notes' => 'nullable|string',
        ]);

        $match->update($validated);

        return redirect()->route('admin.matches.index')
            ->with('success', 'Match updated successfully');
    }

    /**
     * Delete the specified match.
     */
    public function destroy(SportMatch $match)
    {
        $match->delete();

        return redirect()->route('admin.matches.index')
            ->with('success', 'Match deleted successfully');
    }

    /**
     * Show composition editor for a match.
     */
    public function editComposition(SportMatch $match): Response
    {
        return Inertia::render('Admin/Matches/Composition', [
            'match' => $match->load(['team1', 'team2', 'players']),
            'team1Players' => $match->team1->players()->with(['matches' => function ($q) use ($match) {
                $q->where('match_id', $match->id);
            }])->get(),
            'team2Players' => $match->team2->players()->with(['matches' => function ($q) use ($match) {
                $q->where('match_id', $match->id);
            }])->get(),
        ]);
    }

    /**
     * Save composition for a match.
     */
    public function saveComposition(Request $request, SportMatch $match)
    {
        $validated = $request->validate([
            'compositions' => 'required|array',
            'compositions.*.player_id' => 'required|exists:players,id',
            'compositions.*.poste' => 'required|in:gardien,defenseur,milieu,attaquant,entraineur',
            'compositions.*.titulaire' => 'required|boolean',
        ]);

        foreach ($validated['compositions'] as $composition) {
            $match->players()->syncWithoutDetaching([
                $composition['player_id'] => [
                    'poste' => $composition['poste'],
                    'titulaire' => $composition['titulaire'],
                ],
            ]);
        }

        return redirect()->route('admin.matches.index')
            ->with('success', 'Composition saved successfully');
    }
}
