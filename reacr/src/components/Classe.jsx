import React, { useEffect, useState } from 'react';
import { Eye,Users, MapPin, BookOpen, Edit, Trash2, NotebookText, Plus } from 'lucide-react';
import axios from 'axios';
import Nav from './Nav';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Link } from 'react-router-dom';

function Classe() {
  const [classe, setClasse] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [displayCount, setDisplayCount] = useState(0);
  const [message, setMessage] = useState(null);

  const getClasses = () => {
    axios.get('http://127.0.0.1:8000/api/classes')
      .then((res) => {
        setClasse(res.data.classes);
        setLoading(true);
      })
      .catch(() => {
        setError('Erreur lors du chargement des classes.');
        setLoading(false);
      });
  };

  const onDelete = (id) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette classe ?')) return;

    axios.delete(`http://127.0.0.1:8000/api/classes/${id}`, { headers: { Accept: 'application/json' } })
      .then((res) => {
        setMessage(res.data.message);
        getClasses();
        setTimeout(() => setMessage(null), 3000);
      })
      .catch(() => setError('Erreur lors de la suppression.'));
  };

  useEffect(() => {
    AOS.init({ duration: 1000, easing: 'ease-in-out', once: true });
    getClasses();
  }, []);

  // Animation du compteur
  useEffect(() => {
    if (!loading || classe.length === 0) return;
    let start = 0;
    const end = classe.length;
    const duration = 1000;
    const stepTime = 20;
    const increment = end / (duration / stepTime);

    const counter = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setDisplayCount(Math.floor(start));
    }, stepTime);

    return () => clearInterval(counter);
  }, [loading, classe]);

  if (error) {
    return (
      <>
        <Nav />
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center shadow-xl max-w-md mx-auto">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
              </svg>
            </div>
            <h3 className="text-xl font-bold text-red-900 mb-2">Erreur</h3>
            <p className="text-red-700 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Réessayer
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Nav />
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
        {/* Header avec fond décoratif */}
        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 pt-20 pb-20">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute top-32 right-20 w-16 h-16 bg-white/5 rounded-full animate-pulse delay-300"></div>
            <div className="absolute bottom-10 left-1/3 w-12 h-12 bg-white/10 rounded-full animate-pulse delay-700"></div>
          </div>
          
          <div className="relative max-w-7xl mx-auto px-6 text-center">
            <div data-aos="fade-down" className="mb-8">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                Gestion des <span className="text-yellow-300">Classes</span>
              </h1>
              <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                Organisez et suivez efficacement vos classes et étudiants dans un environnement moderne et intuitif
              </p>
            </div>

            {/* Statistiques */}
            <div data-aos="fade-up" className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-md mx-auto border border-white/20 shadow-2xl">
              <div className="text-white/80 text-lg font-semibold mb-2">Nombre total de classes</div>
              <div className="text-6xl font-extrabold text-white mb-2">{displayCount}</div>
              <div className="text-blue-200">Classes enregistrées dans le système</div>
            </div>
          </div>
        </div>

        {/* Bouton d'ajout */}
        <div className="max-w-7xl mx-auto px-6 -mt-8 relative z-10">
          <div data-aos="fade-up" className="text-center">
            <Link 
              to="/classe/create" 
              className="inline-flex items-center bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-4 rounded-2xl font-semibold shadow-2xl hover:shadow-green-500/25 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
            >
              <Plus className="mr-3" size={24} />
              Ajouter une nouvelle classe
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-16">
          {/* Message de succès */}
          {message && (
            <div data-aos="slide-down" className="mb-8 p-4 rounded-2xl bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 shadow-lg">
              <div className="flex items-center gap-3 text-green-700">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="font-medium">{message}</span>
              </div>
            </div>
          )}

          {/* Loader */}
          {!loading && (
            <div className="flex justify-center py-20">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-purple-500 rounded-full animate-spin animate-reverse"></div>
              </div>
            </div>
          )}

          {/* Grid des classes */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {classe.length > 0 ? (
                classe.map((item, index) => (
                  <div
                    key={item.id || index}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="group relative bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl border border-slate-200/50 transition-all duration-500 hover:-translate-y-3 overflow-hidden"
                  >
                    {/* Effets décoratifs */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-purple-500/10 rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-700 ease-out"></div>
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-indigo-400/5 to-cyan-400/5 rounded-full translate-y-12 -translate-x-12 group-hover:scale-125 transition-transform duration-700 ease-out"></div>

                    <div className="relative z-10">
                      {/* Header de la carte */}
                      <div className="flex items-center justify-between mb-6">
                        <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                          <BookOpen className="text-white" size={24} />
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          <span className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium border border-green-200">
                            Active
                          </span>
                        </div>
                      </div>

                      {/* Nom de la classe */}
                      <h3 className="text-xl font-bold text-slate-900 mb-6 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                        {item.nom_classe}
                      </h3>

                      {/* Informations */}
                      <div className="space-y-4 mb-8">
                        <div className="flex items-center text-slate-600 group-hover:text-slate-700 transition-colors">
                          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center mr-3 group-hover:bg-blue-100 transition-colors">
                            <MapPin size={18} className="text-blue-500" />
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">Salle</div>
                            <div className="font-semibold">{item.salle}</div>
                          </div>
                        </div>
                        <div className="flex items-center text-slate-600 group-hover:text-slate-700 transition-colors">
                          <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center mr-3 group-hover:bg-purple-100 transition-colors">
                            <Users size={18} className="text-purple-500" />
                          </div>
                          <div>
                            <div className="text-xs text-slate-500 font-medium">Effectif</div>
                            <div className="font-semibold">{item.effectif} étudiants</div>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-3">
                        <Link to={`/classe/${item.id}/edit`} className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-4 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2">
                        <Edit size={16} /> 
                        <span>Modifier</span>
                        </Link>

                        <button
                          onClick={() => onDelete(item.id)}
                          className="bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 p-3 rounded-xl transition-all duration-300 hover:shadow-lg flex items-center justify-center group/delete"
                        >
                          
                          <Trash2 size={16} className="group-hover/delete:animate-pulse" />
                        </button>
                         

                      </div>
                      <Link to={`/classes/detaille/${item.id}`}  className='btn btn-warning rounded-lg mt-2 w-full'>
                         <Eye />
                          Voir Plus
                         </Link>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-20 col-span-full">
                  <div data-aos="zoom-in" className="max-w-md mx-auto">
                    <div className="w-32 h-32 bg-gradient-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                      <BookOpen size={48} className="text-slate-400" />
                    </div>
                    <h3 className="text-3xl font-bold text-slate-900 mb-4">Aucune classe trouvée</h3>
                    <p className="text-slate-600 mb-8 leading-relaxed">
                      Votre espace de gestion est vide. Commencez par créer votre première classe pour organiser vos étudiants et structurer votre enseignement.
                    </p>
                    <Link 
                      to="/classe/create"
                      className="inline-flex items-center bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    >
                      <Plus className="mr-3" size={20} />
                      Créer ma première classe
                    </Link>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Classe;