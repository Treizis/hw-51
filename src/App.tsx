import './App.css'
import Ball from "./ Ball.tsx";
import {useState} from "react";

const App = () => {
  const [numbers, setNumbers] = useState([5, 11, 16, 23, 32]);

  const generateNumbers = () => {
    const newNumbers: number[] = [];

    while (newNumbers.length < 5) {
      const randomNumber = Math.floor(Math.random() * 32 + 5);

      if (!newNumbers.includes(randomNumber)) {
        newNumbers.push(randomNumber);
      }
    }

    newNumbers.sort((a, b) => a - b);
    setNumbers(newNumbers);
  };

  return (
      <div className={'ball-container'}>
        <button className={'ball-btn'} onClick={generateNumbers}>New numbers</button>

        <div className="balls-list">
          <Ball number={numbers[0]} />
          <Ball number={numbers[1]} />
          <Ball number={numbers[2]} />
          <Ball number={numbers[3]} />
          <Ball number={numbers[4]} />
        </div>
      </div>
  );
};

export default App
