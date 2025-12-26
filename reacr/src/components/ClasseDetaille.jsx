import React, { useEffect, useState } from 'react';
import { Users, GraduationCap, BookOpen, Mail, Phone } from 'lucide-react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Nav from './Nav';
function ClasseDetaille() {
    const { id } = useParams();

    const [prof, setProf] = useState([]);
    const [student, setStudent] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState(null);
    const [classeInfo, setClasseInfo] = useState({});

    const getStudentAndProf = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`http://127.0.0.1:8000/api/classes/${id}`);
            
            console.log(response.data);

            setProf(response.data.classe.professeurs );
            setStudent(response.data.classe.students );
            setClasseInfo(response.data.classe);
            setMessage(null);
        } catch (error) {
            console.error(error);
            setMessage("Erreur lors du chargement des données");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            getStudentAndProf();
        }
    }, [id]);

    // Loader
    if (loading) {
        return (
          <>
          <Nav/>
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                <span className="ml-3 mt-4 text-gray-600">Chargement...</span>
            </div>
            </>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* En-tête de la classe */}
            <Nav/>
            <div className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <BookOpen className="h-8 w-8 text-blue-600" />
                            <div>
                                <h1 className="text-3xl font-bold text-gray-900">
                                    Classe {classeInfo.nom || `#${id}`}
                                </h1>
                                <p className="text-gray-500 mt-1">
                                    {classeInfo.niveau || "Détails de la classe"}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <div className="flex items-center">
                                <GraduationCap className="h-5 w-5 mr-2" />
                                {prof.length} Professeur{prof.length > 1 ? 's' : ''}
                            </div>
                            <div className="flex items-center">
                                <Users className="h-5 w-5 mr-2" />
                                {student.length} Étudiant{student.length > 1 ? 's' : ''}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Message erreur */}
                {message && (
                    <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                        {message}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Section Professeurs */}
                    <div className="bg-white rounded-lg shadow-sm border">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                                <GraduationCap className="h-6 w-6 mr-3 text-blue-600" />
                                Professeurs ({prof.length})
                            </h2>
                        </div>
                        <div className="p-6">
                            {prof.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                    <GraduationCap className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                                    <p>Aucun professeur assigné</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {prof.map((professeur, index) => (
                                        <div key={index} className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg border border-blue-100 hover:bg-blue-100 transition-colors">
                                            <div className="h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
                                                {professeur.nom?.charAt(0).toUpperCase() || 'P'}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-lg font-medium text-gray-900">
                                                    {professeur.nom} {professeur.prenom}
                                                </p>
                                                <p className="text-sm text-blue-700 font-medium">
                                                    {professeur.matiere.nom}
                                                </p>
                                              
                                                {professeur.telephone && (
                                                    <p className="flex items-center text-sm text-gray-600 mt-1">
                                                        <Phone className="h-4 w-4 mr-2" />
                                                        {professeur.telephone}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Section Étudiants */}
                    <div className="bg-white rounded-lg shadow-sm border">
                        <div className="px-6 py-4 border-b border-gray-200">
                            <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                                <Users className="h-6 w-6 mr-3 text-green-600" />
                                Étudiants ({student.length})
                            </h2>
                        </div>
                        <div className="p-6">
                            {student.length === 0 ? (
                                <div className="text-center py-8 text-gray-500">
                                    <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                                    <p>Aucun étudiant inscrit</p>
                                </div>
                            ) : (
                                <div className="space-y-3 max-h-96 overflow-y-auto">
                                    {student.map((etudiant, index) => (
                                        <div key={index} className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg border border-green-100 hover:bg-green-100 transition-colors">
                                            <div className="h-10 w-10 bg-green-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
                                                {etudiant.nom?.charAt(0).toUpperCase() || 'E'}
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-900">
                                                    {etudiant.nom} {etudiant.prenom}
                                                </p>
                                                {etudiant.numero_etudiant && (
                                                    <p className="text-xs text-green-700">
                                                        #{etudiant.numero_etudiant}
                                                    </p>
                                                )}
                                             
                                            </div>
                                            {etudiant.moyenne && (
                                                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                    {etudiant.moyenne.toFixed(2)}/20
                                                </span>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Section statistiques */}
                {(prof.length > 0 || student.length > 0) && (
                    <div className="mt-8 bg-white rounded-lg shadow-sm border p-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Statistiques de la classe</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="text-center p-4 bg-blue-50 rounded-lg">
                                <div className="text-2xl font-bold text-blue-600">{prof.length}</div>
                                <div className="text-sm text-gray-600">Professeur{prof.length > 1 ? 's' : ''}</div>
                            </div>
                            <div className="text-center p-4 bg-green-50 rounded-lg">
                                <div className="text-2xl font-bold text-green-600">{student.length}</div>
                                <div className="text-sm text-gray-600">Étudiant{student.length > 1 ? 's' : ''}</div>
                            </div>
                          
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ClasseDetaille;
