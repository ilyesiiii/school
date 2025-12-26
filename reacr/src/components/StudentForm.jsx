import React, { useState, useRef, useEffect } from 'react';
import Nav from './Nav';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function StudentForm() {
  const [classes, setClasses] = useState([]);
  const [message, setMessage] = useState('');
  const [typeMessage, setTypeMessage] = useState('success');
  const [imagePreview, setImagePreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { id } = useParams();
const [loading,setLoading]=useState(false);
  // Refs
  const nomRef = useRef();
  const prenomRef = useRef();
  const sexeRef = useRef();
  const dateNaissanceRef = useRef();
  const ageRef = useRef();
  const imageRef = useRef();
  const classeRef = useRef();

  // Charger les classes
  const getClasses = () => {
    axios.get('http://127.0.0.1:8000/api/classes')
      .then((response) => setClasses(response.data.classes))
      .catch((error) => console.error(error));
  };

  // Charger l'étudiant si modification
  const getStudent = () => {
    axios.get(`http://127.0.0.1:8000/api/students/${id}`)
      .then((response) => {
        setLoading(true);
        const student = response.data.student;
        nomRef.current.value = student.nom;
        prenomRef.current.value = student.prenom;
        sexeRef.current.value = student.sexe;
        classeRef.current.value = student.classe.id;
        dateNaissanceRef.current.value = student.date_de_naissance;
        ageRef.current.value = student.age;
        setImagePreview(`http://127.0.0.1:8000/storage/${student.image}`);
      })
      .catch((error) => console.error(error));
  };

  useEffect(() => {
    getClasses();
    if (id) getStudent();
  }, []);

  // Prévisualisation image
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!nomRef.current.value || !prenomRef.current.value || !sexeRef.current.value || !classeRef.current.value) {
      setTypeMessage('error');
      setMessage("Veuillez remplir tous les champs obligatoires !");
      setIsSubmitting(false);
      setTimeout(() => setMessage(''), 5000);
      return;
    }

    // Création du FormData
    const formData = new FormData();
    formData.append('nom', nomRef.current.value);
    formData.append('prenom', prenomRef.current.value);
    formData.append('age', ageRef.current.value);
    formData.append('sexe', sexeRef.current.value);
    formData.append('moyenne', 0);
    formData.append('date_de_naissance', dateNaissanceRef.current.value);
    formData.append('classes_id', classeRef.current.value);

    // Ajouter l'image si présente
    if (imageRef.current.files[0]) {
      formData.append('image', imageRef.current.files[0]);
    }

    // POST ou PUT
    const url = id ? `http://127.0.0.1:8000/api/students/${id}` : 'http://127.0.0.1:8000/api/students';
    const method = id ? 'post' : 'post'; // Axios + FormData + PUT via _method

    try {
      const response = await axios({
        method: 'post',
        url: id ? `${url}?_method=PUT` : url,
        data: formData,
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setMessage(response.data.message);
      setTypeMessage('success');
    } catch (error) {
      setTypeMessage('error');
      if (error.response && error.response.data && error.response.data.errors?.image) {
        setMessage(error.response.data.errors.image[0]);
      } else {
        setMessage("Erreur lors de l'enregistrement !");
      }
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Nav />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4 shadow-lg">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              {id ? "Modifier Étudiant" : "Nouveau Étudiant"}
            </h1>
            <p className="text-gray-600 text-lg">{id ? "Modifiez les informations de l'étudiant" : "Ajoutez un nouvel étudiant à votre système"}</p>
          </div>
           {
            id && !loading &&(
              <span className="loading loading-infinity loading-xl mx-[50%]"></span>
            )
          }
         
          {/* Formulaire */}
          <div className="bg-white/80 backdrop-blur-lg border-0 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          
            <form onSubmit={handleSubmit} encType="multipart/form-data">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Nom */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nom <span className="text-red-500">*</span>
                  </label>
                  <input type="text" ref={nomRef} placeholder="Entrez le nom" className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 shadow-sm hover:shadow-md" />
                </div>

                {/* Prénom */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Prénom <span className="text-red-500">*</span>
                  </label>
                  <input type="text" ref={prenomRef} placeholder="Entrez le prénom" className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 shadow-sm hover:shadow-md" />
                </div>

                {/* Sexe */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Sexe <span className="text-red-500">*</span>
                  </label>
                  <select ref={sexeRef} defaultValue="" className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md appearance-none">
                    <option disabled value="">Sélectionnez le sexe</option>
                    <option value="Homme">👨 Homme</option>
                    <option value="Femme">👩 Femme</option>
                  </select>
                </div>

                {/* Classe */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Classe <span className="text-red-500">*</span>
                  </label>
                  <select ref={classeRef} defaultValue="" className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md appearance-none">
                    <option disabled value="">Choisissez une classe</option>
                    {classes.map(classe => (
                      <option key={classe.id} value={classe.id}>📚 {classe.nom_classe}</option>
                    ))}
                  </select>
                </div>

                {/* Date de naissance */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Date de naissance
                  </label>
                  <input type="date" ref={dateNaissanceRef} className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md" />
                </div>

                {/* Âge */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Âge
                  </label>
                  <input type="number" ref={ageRef} placeholder="Entrez l'âge" min="16" max="100" className="w-full px-4 py-3 bg-white/70 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 placeholder-gray-400 shadow-sm hover:shadow-md" />
                </div>
              </div>

              {/* Photo */}
              <div className="mt-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Photo de profil
                </label>
                <input type="file" ref={imageRef} accept="image/*" className="hidden" id="image-upload" onChange={handleImageChange} />
                <label htmlFor="image-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-50/50 transition-all duration-200">
                  {imagePreview ? (
                    <img src={imagePreview} alt="Prévisualisation" className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <div className="text-center">
                      <p className="text-gray-600 text-sm">Cliquez pour télécharger ou glissez-déposez</p>
                    </div>
                  )}
                </label>
              </div>

              {/* Bouton */}
              <button type="submit" disabled={isSubmitting} className="w-full mt-8 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg transition-all duration-200 transform hover:scale-[1.02] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300">
                {isSubmitting ? 'Enregistrement...' : (id ? 'Mettre à jour' : "Enregistrer l'étudiant")}
              </button>

              {/* Message */}
              {message && (
                <div className={`mt-6 p-4 rounded-xl text-center font-medium ${
                  typeMessage === 'success' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-red-500 text-white'
                }`}>
                  {message}
                </div>
              )}
            </form>
          </div>

          {/* Footer */}
          <div className="text-center mt-8">
            <p className="text-gray-500 text-sm">
              Tous les champs marqués d'un <span className="text-red-500">*</span> sont obligatoires
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default StudentForm;
