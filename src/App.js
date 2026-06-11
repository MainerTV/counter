import { useState, useEffect } from 'react';

function App() {
  const [value, setValue] = useState(0); 
  const [clickPower, setClickPower] = useState(1); 
  const [autoIncome, setAutoIncome] = useState(0); 

  const clickUpgradeCost = clickPower * 10;
  const autoUpgradeCost = (autoIncome + 1) * 15;

  useEffect(() => {
    if (autoIncome === 0) return;

    const interval = setInterval(() => {
      setValue((prev) => prev + autoIncome);
    }, 1000);

    return () => clearInterval(interval); 
  }, [autoIncome]);

  const buyClickUpgrade = () => {
    if (value >= clickUpgradeCost) {
      setValue((prev) => prev - clickUpgradeCost);
      setClickPower((prev) => prev * 2);
    }
  };

  const buyAutoUpgrade = () => {
    if (value >= autoUpgradeCost) {
      setValue((prev) => prev - autoUpgradeCost);
      setAutoIncome((prev) => prev * 2 + 1);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Счетчик: {value}</h1>
      <p>Клик дает: +{clickPower} | В секунду капает: +{autoIncome}</p>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setValue((prev) => prev - clickPower)}>-</button>
        <button 
          onClick={() => setValue((prev) => prev + clickPower)} 
          style={{ margin: '0 10px', padding: '10px 20px', fontSize: '18px' }}
        >
          Клик! (+{clickPower})
        </button>
        <button onClick={() => setValue((prev) => prev + clickPower)}>+</button>
      </div>

      <h3>Прокачка:</h3>
      <div>
        <button onClick={buyClickUpgrade} disabled={value < clickUpgradeCost}>
          Улучшить клик (*2) — Цена: {clickUpgradeCost}
        </button>
      </div>
      <div style={{ marginTop: '10px' }}>
        <button onClick={buyAutoUpgrade} disabled={value < autoUpgradeCost}>
          Нанять автокликера (*2/сек) — Цена: {autoUpgradeCost}
        </button>
      </div>
    </div>
  );
}

export default App;
