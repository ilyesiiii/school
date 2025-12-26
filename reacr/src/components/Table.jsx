import { useContext, useState } from "react";
import { StudentContext } from "../Context/StudentContext";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { SquarePlus } from "lucide-react";
import { Link } from "react-router-dom";
function Table() {
  const { page, setPage, data, loading, totalPages, fetchStudents, setData } = useContext(StudentContext);
  const [message, setMessage] = useState(null);
  const [filtred,setFiltred]=useState([]);
  const [search,setSearch]=useState(null);
const searchstudent =(e)=>{
  const value=e.target.value;
  setSearch(value);
  if(value==''){
    setFiltred(data)
    return;
  }else{
    const newstudent=data.filter((student)=>{
      return student.nom.toLowerCase().includes(value.toLowerCase());
    })
   setFiltred(newstudent);
 
  }

  

}
  const onDelete = async (id) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet étudiant ?")) return;

    try {
      await axios.delete(`http://127.0.0.1:8000/api/students/${id}`);
      setMessage("L'étudiant a bien été supprimé ✅");

      fetchStudents(); // Refetch après suppression

      setTimeout(() => setMessage(null), 3000);
    } catch (err) {
      setMessage("❌ Erreur lors de la suppression.");
      setTimeout(() => setMessage(null), 3000);
    }
  };

  return (
    <div className="px-5 py-8 space-y-5">
      {/* Loader */}
      {loading && (
        <div className="flex justify-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      )}

      {/* Message animé */}
      <AnimatePresence>
        {message && (
          <motion.div
            key="alert"
            className="alert alert-warning w-72 mx-auto text-center shadow-md"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <span>{message}</span>
          </motion.div>
        )}
      </AnimatePresence>
       <Link   to='/students/create' className="px-2 btn btn-success rounded-lg ">
       <SquarePlus className="mr-3"  />
       Ajouter un étudiant</Link>
       <div className="flex justify-center my-2 w-full">
        <label className="input ">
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
  <input type="search" onChange={(e)=>searchstudent(e)} required placeholder="Search" />
</label>
 </div>
      {/* Table */}
      {!loading && (
        <>
          <div className="overflow-x-auto border rounded-xl shadow-lg bg-base-100">
            <table className="table table-zebra w-full">
              <thead className="bg-primary text-primary-content text-lg">
                <tr>
                  <th>Nom Complet</th>
                  <th>Moyenne</th>
                  <th>Sexe</th>
                  <th>Âge</th>
                  <th>Date de naissance</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(search ? filtred :data).map((student) => (
                  <motion.tr
                    key={student.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="hover:bg-base-200 transition-colors"
                  >
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="mask mask-squircle h-12 w-12">
                         <img
  src={
    student.image
      ? `http://127.0.0.1:8000/storage/${student.image}`
      : 'https://via.placeholder.com/48?text=No+Img'
  }
  alt="Avatar"
  className="w-12 h-12 rounded-full object-cover"
/>



                          </div>
                        </div>
                        <div className="font-semibold">
                          {student.nom} {student.prenom}
                        </div>
                      </div>
                    </td>
                    <td>
                      {student.moyenne === 0 ? (
                        <span className="italic text-gray-400">Non noté</span>
                      ) : (
                        <span className="font-bold">
                          {student.moyenne==null ? 0 :student.moyenne.toFixed(2) }
                        </span>
                      )}
                    </td>
                    <td>
                      <span
                        className={`px-3 py-1 text-sm rounded-full text-white ${
                          student.sexe === "Femme" ? "bg-pink-500" : "bg-blue-500"
                        }`}
                      >
                        {student.sexe}
                      </span>
                    </td>
                    <td>{student.age} ans</td>
                    <td>{student.date_de_naissance}</td>
                    <td className="flex justify-center gap-3">
                      
                      <Link to={`student/${student.id}/edit`} className="btn btn-sm btn-primary shadow-md hover:scale-105 transition-transform rounded-lg">Modifier </Link>
                   
                      <button
                        onClick={() => onDelete(student.id)}
                        className="btn btn-sm btn-error shadow-md hover:scale-105 transition-transform rounded-lg"
                      >
                        Supprimer
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {
            !search ? (
                <div className="flex justify-center mt-6">
            <div className="join shadow-md rounded-lg overflow-hidden">
              <button
                onClick={() => setPage((p) => Math.max(p - 1, 1))}
                disabled={page === 1}
                className="join-item btn btn-outline hover:btn-primary transition-all duration-200"
              >
                ⬅ Précédent
              </button>
              <span className="join-item btn btn-disabled">
                Page {page} / {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                disabled={page === totalPages}
                className="join-item btn btn-outline hover:btn-primary transition-all duration-200"
              >
                Suivant ➡
              </button>
            </div>
          </div>
            )
:''
          }
         
        </>
      )}
    </div>
  );
}

export default Table;
