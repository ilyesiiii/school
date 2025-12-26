<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Matiere;
use Illuminate\Database\Eloquent\SoftDeletes;
class Professeur extends Model
{
    use SoftDeletes;
    protected $fillable=[
        'nom',
        'prenom',
        'telephone',
          'adresse',
          'matieres_id',
          'classes_id'
    ];

    public function matiere(){
        return $this->belongsTo(Matiere::class,'matieres_id');

    }
 
   public function classes()
{
    return $this->belongsToMany(Classe::class, 'classe_professeur');
}

}
