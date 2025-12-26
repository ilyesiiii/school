import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const StudentContext = createContext();

export function StudentProvider({ children }) {
  const [data, setData] = useState([]); // liste des étudiants
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [totalPages, setTotalPages] = useState(1);

  const [count, setCount] = useState(0);
  const [sup, setSup] = useState(0);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/students?page=${page}&limit=${perPage}`);
      

      // Adapter selon la structure renvoyée par ton API
      setData(res.data.students.data);
      setCount(res.data.count);
      setSup(res.data.sup);

      // Calcul du total de pages
      setTotalPages(Math.ceil(res.data.count / perPage));
    } catch (err) {
      console.error("Erreur lors du chargement :", err);
    } finally {
      setLoading(false);
    }
  };

  // Charger à chaque changement de page
  useEffect(() => {
    fetchStudents();
  }, [page]);

  return (
    <StudentContext.Provider value={{
      page, setPage,
      data, setData,
      loading,
      count, sup,
      totalPages,
      fetchStudents
    }}>
      {children}
    </StudentContext.Provider>
  );
}
