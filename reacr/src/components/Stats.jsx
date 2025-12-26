import React, { useContext, useEffect, useState } from "react";
import { StudentContext } from "../Context/StudentContext";
import { animate } from "motion";

function Stats() {
  const {count, setcount, sup } = useContext(StudentContext);

  const [countAnim, setCountAnim] = useState(0);
  const [supAnim, setSupAnim] = useState(0);
  const [infAnim, setInfAnim] = useState(0);
  
  const pourcentageSup = ((sup / count) * 100).toFixed(2);
  const pourcentageInf = (100 - pourcentageSup).toFixed(2);

  useEffect(() => {
    animate(0, count, { duration: 1, onUpdate: v => setCountAnim(Math.floor(v)) });
    animate(0, sup, { duration: 1, onUpdate: v => setSupAnim(Math.floor(v)) });
    animate(0, count - sup, { duration: 1, onUpdate: v => setInfAnim(Math.floor(v)) });
  }, [count, sup]);

  return (
    <div className="stats shadow mx-10 bg-base-100 rounded-xl border border-base-200">

      {/* Nombre total */}
      <div className="stat place-items-center">
        <div className="stat-title text-lg font-semibold">Nombre d'étudiants</div>
        <div className="stat-value text-primary">{countAnim}</div>
        <div className="stat-desc text-gray-500">Du 1 Janvier au 1 Février</div>
      </div>

      {/* Moyenne ≥ 10 */}
      <div className="stat place-items-center">
        <div className="stat-title text-lg font-semibold">Moyenne ≥ 10</div>
        <div className="stat-value text-success">{supAnim}</div>
        <div className="stat-desc text-success">↗︎ {pourcentageSup}%</div>
      </div>

      {/* Moyenne < 10 */}
      <div className="stat place-items-center">
        <div className="stat-title text-lg font-semibold">Moyenne &lt; 10</div>
        <div className="stat-value text-error">{infAnim}</div>
        <div className="stat-desc text-error">↘︎ {pourcentageInf}%</div>
      </div>

    </div>
  );
}

export default Stats;
