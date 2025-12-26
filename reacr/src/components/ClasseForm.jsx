import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, MapPin, Save, ArrowLeft, CheckCircle } from 'lucide-react';
import Nav from './Nav';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function ClasseForm() {
  const { id } = useParams();
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate=useNavigate();
  // Références des inputs
  const nomClasseRef = useRef(null);
  const salleRef = useRef(null);

  const getClasse = () => {
    axios
      .get(`http://127.0.0.1:8000/api/classes/${id}`)
      .then((response) => {
        console.log(response.data.classe.nom_classe)
        if(nomClasseRef) nomClasseRef.current.value = response.data.classe.nom_classe;
        if (salleRef.current) salleRef.current.value = response.data.classe.salle;
      })
      .catch((error) => {
        console.error(error);
      });
  };

  useEffect(() => {
    if (id) {
      getClasse();
    }
    AOS.init({ duration: 800, easing: 'ease-in-out', once: true });
  }, []);

  const validateForm = () => {
    const newErrors = {};
    if (!nomClasseRef.current.value.trim())
      newErrors.nom_classe = 'Le nom de la classe est requis';
    if (!salleRef.current.value.trim())
      newErrors.salle = 'La salle est requise';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    
      const payload = {
        nom_classe: nomClasseRef.current.value,
        salle: salleRef.current.value,
      }
if(!id){
 axios.post('http://127.0.0.1:8000/api/classes', payload)
  .then((response) => {
    console.log(response);
    setMessage(response.data.message);

    // Reset les champs
    nomClasseRef.current.value = '';
    salleRef.current.value = '';
    setErrors({});


  setTimeout(() => {
      setMessage(null);
    }, 700);

    setTimeout(()=>{
        navigate('/classes')
    },750)
  })
  .catch((error) => {
    console.error(error);
    if (error.response && error.response.data.errors) {
      setErrors(error.response.data.errors);
    }
  })
  .finally(() => {
    setIsSubmitting(false);
  });

}else{
    axios.put(`http://127.0.0.1:8000/api/classes/${id}`,payload).then((response)=>{
      setMessage(response.data.message);
      setIsSubmitting(false);
      setTimeout(() => {
      setMessage(null);
    }, 700);

    setTimeout(()=>{
        navigate('/classes')
    },750)
    }).catch((error)=>{
          console.log(error)
    })
}
  };

  return (
    <>
      <Nav />

      {/* Message de succès */}
      {message && (
        <div className="fixed top-5 left-5 z-50">
          <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-3 rounded relative">
            {message}
            <button
              onClick={() => setMessage('')}
              className="absolute top-1 right-2 text-blue-700 font-bold"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 pt-20 pb-16">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative max-w-4xl mx-auto px-6 text-center">
            <div
              data-aos="fade-down"
              className="flex items-center justify-center gap-2 text-blue-100 mb-6"
            >
              <Link to="/classes" className="hover:text-white transition-colors">
                Classes
              </Link>
              <span>/</span>
              <span className="text-white font-medium">
                {id ? 'Modifier la classe' : 'Nouvelle classe'}
              </span>
            </div>

            <h1
              data-aos="fade-down"
              className="text-4xl md:text-5xl font-bold text-white mb-4"
            >
              {id ? 'Modifier la classe' : 'Créer une Nouvelle Classe'}
            </h1>
          </div>
        </div>

        {/* Formulaire */}
        <div className="max-w-4xl mx-auto px-6 -mt-8 relative z-10">
          <div
            data-aos="fade-up"
            className="bg-white rounded-3xl shadow-2xl border border-slate-200/50 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-slate-50 to-slate-100 px-8 py-6 border-b border-slate-200">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <BookOpen className="text-white" size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Informations de la classe</h2>
                  <p className="text-slate-600">
                    {id
                      ? 'Modifiez les détails de la classe existante'
                      : 'Saisissez les détails de la nouvelle classe'}
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Nom de la classe */}
                <div data-aos="fade-right" data-aos-delay="100">
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen size={18} className="text-blue-500" />
                      Nom de la classe
                    </div>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="nom_classe"
                      ref={nomClasseRef}
                      placeholder="Ex: Terminale S1, 6ème A..."
                      className={`w-full px-4 py-4 bg-slate-50 border-2 rounded-2xl font-medium transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:bg-white ${
                        errors.nom_classe
                          ? 'border-red-300 focus:border-red-500'
                          : 'border-slate-200 focus:border-blue-500'
                      }`}
                    />
                    {nomClasseRef.current?.value && (
                      <CheckCircle
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500"
                        size={20}
                      />
                    )}
                  </div>
                  {errors.nom_classe && (
                    <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                      <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                      {errors.nom_classe}
                    </p>
                  )}
                </div>

                {/* Salle */}
                <div data-aos="fade-left" data-aos-delay="200">
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin size={18} className="text-purple-500" />
                      Salle de classe
                    </div>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      name="salle"
                      ref={salleRef}
                      placeholder="Ex: Salle 101, Amphi A..."
                      className={`w-full px-4 py-4 bg-slate-50 border-2 rounded-2xl font-medium transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:bg-white ${
                        errors.salle
                          ? 'border-red-300 focus:border-red-500'
                          : 'border-slate-200 focus:border-purple-500'
                      }`}
                    />
                    {salleRef.current?.value && (
                      <CheckCircle
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-green-500"
                        size={20}
                      />
                    )}
                  </div>
                  {errors.salle && (
                    <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                      <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                      {errors.salle}
                    </p>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div
                data-aos="fade-up"
                data-aos-delay="500"
                className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-slate-200 mt-8"
              >
                <Link
                  to="/classes"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-2xl transition-all duration-300 hover:shadow-lg"
                >
                  <ArrowLeft size={20} />
                  Retour aux classes
                </Link>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:transform-none"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Enregistrement en cours...
                    </>
                  ) : (
                    <>
                      <Save size={20} />
                      {id ? 'Mettre à jour' : 'Créer la classe'}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default ClasseForm;
