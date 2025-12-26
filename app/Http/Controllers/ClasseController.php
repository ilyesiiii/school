<?php

namespace App\Http\Controllers;

use App\Models\Classe;
use App\Models\Studnet;
use Illuminate\Http\Request;

class ClasseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $classes=Classe::all();
        return response()->json([
            'classes'=>$classes
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
      $form = $request->validate([
    'nom_classe' => 'required|string|min:3',
    'salle'      => 'required|string'
]);
      Classe::create([
        'nom_classe'=>$request->nom_classe,
        'salle'=>$request->salle,
        'effectif'=>0
      ]);
      return response()->json([
        'message'=>'La classe a été créée avec succès',
      ]);

    }
    public function edit($id){
        $classe=Classe::FindOrFail($id);

        return response()->json([
            'classe'=>$classe
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $classe = Classe::with('professeurs.matiere', 'students')->findOrFail($id);

        return response()->json([
            'classe'=>$classe
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
   
    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    { 
         $classe=Classe::FindOrFail($id);
        $form= $request->validate([
                'nom_classe' => 'required|string|min:3',
    'salle'      => 'required|string'
         ]);
         $classe->update([
            'nom_classe'=>$form['nom_classe'],
            'salle'=>$form['salle']
         ]);
        return response()->json([
            'message'=>'La classe a bien été modifie ✅'
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy( $id)
    {
        $classe=Classe::findOrFail($id);
        $classe->delete();
        return response()->json([
            'message'=>'La classe a bien été supprimé ✅'
        ]);
    }
}
