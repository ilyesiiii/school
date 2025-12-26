<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class StudentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $student=Student::latest()->paginate(10);
        $count=Student::count();
        $sup=Student::where('moyenne','>=',10)->count();

        return response()->json([
            'students'=>$student,
            'count'=>$count,
            'sup'=>$sup
        ]);
    }

   

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $form=$request->validate([
            'nom'=>'required |string | min:3| max:20',
            'prenom'=>'required|string | min:3|max:20',
            'sexe'=>'required |in:Homme,Femme',
            'age'=>'required |integer |min:8',
            'date_de_naissance'=>'required |date',
            'classes_id'=>'exists:classes,id',
            'image'=>'required|image |max:4096'
        ]);

 DB::table('classes')
    ->where('id', $request->classes_id)
    ->increment('effectif');


        $form['image']=$request->image->store('students','public');
        Student::create([
        'nom' => $form['nom'],
        'prenom' => $form['prenom'],
        'sexe' => $form['sexe'],
        'age' => $form['age'],
        'date_de_naissance' => $form['date_de_naissance'],
        'image' => $form['image'],
        'classes_id' => $form['classes_id']
    ]);

        return response()->json([
            'message'=>'Étudiant ajouteé avec succès !'
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $student=Student::findOrFail($id);
        $classe=$student->classe;
        return response()->json([
            'student'=>$student,
            'classe'=>$classe,
        ]);
    }

   
    /**
     * Update the specified resource in storage.
     */
public function update(Request $request, $id)


{
    $form = $request->validate([
        'nom' => 'required|string|min:3|max:20',
        'prenom' => 'required|string|min:3|max:20',
        'sexe' => 'required|in:Homme,Femme',
        'age' => 'required|integer|min:8',
        'date_de_naissance' => 'required|date',
        'classes_id' => 'exists:classes,id',
        'image' => 'nullable|image|max:4096' // <- nullable au lieu de required
    ]);

    

    $student = Student::findOrFail($id);

    if ($student->classes_id != $request->classes_id) {
    // Décrémenter l'ancienne classe
    DB::table('classes')
        ->where('id', $student->classes_id)
        ->decrement('effectif');

    // Incrémenter la nouvelle classe
    DB::table('classes')
        ->where('id', $request->classes_id)
        ->increment('effectif');
 }


    // Si l'image est fournie, on la stocke
    if ($request->hasFile('image')) {
         if ($student->image && Storage::disk('public')->exists($student->image)) {
        Storage::disk('public')->delete($student->image);
    }
        $form['image'] = $request->file('image')->store('students', 'public');

    } else {
        // Sinon on ne touche pas à l'image
        unset($form['image']);
    }

    $student->update($form);

    return response()->json([
        'message' => 'L’étudiant a été bien modifié',
        'student' => $student
    ]);
}


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Student $student)
    {
        
         if ($student->image && Storage::disk('public')->exists($student->image)) {
        Storage::disk('public')->delete($student->image);
    }
    $student->delete();
        return response()->json([
            'message'=>'l etudiant a ete bien supprime'
        ]);
    }
}
