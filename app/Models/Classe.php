<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\Student;
class Classe extends Model
{
     use SoftDeletes;
    
    protected $fillable=[
        'nom_classe',
        'effectif',
        'salle'
    ];
    function students(){
       return $this->HasMany(Student::class,'classes_id');
    }
    public function professeurs()
{
    return $this->belongsToMany(Professeur::class, 'classe_professeur');
}

}
