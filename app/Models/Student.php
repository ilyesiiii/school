<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use App\Models\Classe;
class Student extends Model
{
 use SoftDeletes;  
 protected $fillable = [
    'nom',
     'prenom',
      'sexe',
       'age',
        'date_de_naissance',
         'image', 
         'classes_id'
];


   function classe(){
       return    $this->BelongsTo(Classe::class,'classes_id');
   }
}
