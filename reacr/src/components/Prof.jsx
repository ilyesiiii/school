import React, { useEffect, useRef, useState } from 'react';
import { Phone, MapPin, BookOpen, User, Loader2 } from 'lucide-react';
import Nav from './Nav';
import axios from 'axios';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { animate, motion, useMotionValue, useTransform } from "framer-motion";

function Prof() {
    const count = useMotionValue(0);
  const rounded = useTransform(count, latest => Math.round(latest));

  const [professeurs, setProfesseurs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [filtred,setFiltred]=useState([]);
  const [search,setSearch]=useState(null);


  const searchprof=(e)=>{
    setSearch(e.target.value)
    const value=e.target.value
    if(e.target.value ==''){
      setFiltred(professeurs)
        animate(count,professeurs.length, { duration: 1 });
      return
    }else{
      console.log (e.target.value)
  
     const newprof=professeurs.filter((prof)=>{
          return prof.nom.toLowerCase().includes(value.toLowerCase())
     })
     console.log(newprof.length)
     animate(count,newprof.length, { duration: 1 });
     setFiltred(newprof);
      

    }

  }
  // Motion values pour l’animation du compteur

  const getProfesseurs = () => {
    setLoading(true);
    axios.get('http://127.0.0.1:8000/api/professeurs')
      .then((response) => {
        setProfesseurs(response.data.professeurs);
        setLoading(false);

        // Animation du compteur jusqu’au nombre de profs
        animate(count, response.data.professeurs.length, { duration: 1.5 });
      })
      .catch((error) => {
        setLoading(false);
        setMessage('Erreur de chargement des professeurs');
      });
  };

  useEffect(() => {
    AOS.init();
    getProfesseurs();
  }, []);

  const onDelete =(id)=>{
    if(!confirm('est ce que vous etez sur de supprimer ce prof')) return;
     axios.delete(`http://127.0.0.1:8000/api/professeurs/${id}`).then((response)=>{
         setMessage(response.data.message)
         getProfesseurs();
         setTimeout(()=>{
            setMessage(null);
         },1500)
     }).catch((error)=>{
        console.log(error)
        setMessage('error lors de suppression');
         setTimeout(()=>{
            setMessage(null);
         },3500)

     })
  }


  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      
      <div className="container mx-auto px-4 py-8">
        {/* En-tête */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Liste des Professeurs
          </h1>
          <p className="text-gray-600">
            Gérez et consultez les informations de vos professeurs
          </p>
        </div>

        {/* Message d'erreur */}
        {message && (
          <div className="max-w-md mx-auto mb-8">
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-center">
              {message}
            </div>
          </div>
        )}

        {/* État de chargement */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600 mb-4" />
            <p className="text-gray-600 text-lg">Chargement des professeurs...</p>
          </div>
        ) : (
          <>

             
            {/* Statistiques */}
            <div className="max-w-sm mx-auto mb-8">
              <div className="bg-white rounded-lg shadow-md p-6 text-center">
                <motion.div className="text-3xl font-bold text-blue-600">
                  {rounded}
                </motion.div>
                <div className="text-gray-600">
                  Professeur{professeurs.length > 1 ? 's' : ''} au total
                </div>
              </div>
            </div>

            <div className='m-6  flex justify-center rounded-lg '>
              <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" required onChange={(e)=>searchprof(e)}     placeholder="Search" />
</label>
            </div>

            {/* Grille des professeurs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {(search ? filtred:professeurs).map((prof) => (
                <div
                  data-aos="fade-up"
                  key={prof.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
                >
                  <div className="p-6">
                    {/* Avatar et nom */}
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-lg font-bold text-gray-900">
                          {prof.nom} {prof.prenom}
                        </h2>
                      </div>
                    </div>

                    {/* Informations */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="w-4 h-4 mr-2 text-green-500" />
                        <span>{prof.telephone || 'Non renseigné'}</span>
                      </div>
                      
                      <div className="flex items-start text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2 mt-0.5 text-red-500 flex-shrink-0" />
                        <span className="line-clamp-2">{prof.adresse || 'Non renseignée'}</span>
                      </div>
                      
                      <div className="flex items-center text-sm text-gray-600">
                        <BookOpen className="w-4 h-4 mr-2 text-blue-500" />
                        <span>{prof.matiere ? prof.matiere.nom : 'Non attribuée'}</span>
                      </div>
                    </div>

                    {/* Badge matière */}
                    {prof.matiere && (
                      <div className="mb-4">
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                          {prof.matiere.nom}
                        </span>
                      </div>
                    )}

                    {/* Bouton d'action */}
                    <button className="w-full bg-gradient-to-r from-green-400 to-green-500 hover:from-blue-600 hover:to-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
 <a 
  href={`tel:${prof.telephone}`} 
  target="_blank" 
  rel="noopener noreferrer"
>
  Appeler
</a>

</button>
<div className='flex justify-between mt-2 w-full'>
    <button className="btn  btn-primary w-[40%] rounded-lg">Modifier</button>
    <button onClick={()=>{onDelete(prof.id)}}  className="btn  btn-error w-[40%] rounded-lg">Supprimer</button>
</div>

                  </div>
                </div>
              ))}
            </div>

            {/* Message si aucun professeur */}
            {professeurs.length === 0 && !loading && (
              <div className="text-center py-16">
                <User className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">Aucun professeur trouvé</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Prof;
