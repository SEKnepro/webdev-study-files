import React from 'react';
import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchBestEmployeesData, fetchData, IData } from "../../api.ts";
import { BestEmployees } from "../BestEmployees/BestEmployees.tsx";
import { Team } from "../Team/Team.tsx";
import "./styles.css";

function App() {
  const [month, setMonth] = useState(1);
  const [year, setYear] = useState(2024);
  const [data, setData] = useState<IData>();

  useEffect(() => {
    fetchData().then((data) => setData(data));
  }, []);

  const { profit = [], team = [] } = data || {};

  /* Вычисляет доход на количество месяцев */
  const calculateProfitSum = (month: number) =>
    month * profit.reduce((acc, i) => acc + i, 0);

  const profitSum = useMemo(() => calculateProfitSum(month), [month, profit]);
  const date = useMemo(() => `${month}/${year}`, [month, year]);

  const getApi = useCallback(() => fetchBestEmployeesData(year), [year]);

  /* Увеличивает месяц */
  const onIncMonth = useCallback(
    () => setMonth((count) => (count === 12 ? 1 : count + 1)),
    []
  );

  /* Уменьшает год до 2018го */
  const onDecYear = useCallback(
    () => setYear((count) => (count === 2018 ? 2018 : count - 1)),
    []
  );

  const MemoizedBestEmployees = React.memo(BestEmployees);
  const MemoizedTeam = React.memo(Team);

  return (
    <div>
      <h1>App</h1>
      <div className="buttons">
        <button onClick={onIncMonth}>month is {month}</button>
        <button onClick={onDecYear}>year is {year}</button>
      </div>
      <div className="block">
        <p>Date is: {date}</p>
        <p>Profit sum is: {profitSum} $</p>
      </div>
      <MemoizedBestEmployees getApi={getApi} />
      <MemoizedTeam team={team} />
    </div>
  );
}

export default App;