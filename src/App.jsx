import Dice from "./dice.jsx"
import './App.css'
import { useState, useEffect } from "react"
import Confetti from "react-confetti"

export default function App() {
  const [dices, setDices] = useState(() => generateDices())
  const [roll, setRoll] = useState(0)
  const [won, setWon] = useState(false)
  const [time, setTime] = useState(0)
  const [bestTime, setBestTime] = useState(0)

  function generateDices(){
    return new Array(10).fill(0).map((x, i) => {
      return {
        value: (Math.ceil(Math.random() * 6)),
        frozen : false
      }
    })
  }

  useEffect(() => {
    if (won) return

    const interval = setInterval(() => {
      setTime(prevTime => prevTime + 1)
    }, 1000)

    return () => clearInterval(interval)
  }, [won])

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`
  }
  
  const gameWon = dices.every(dice => dice.value === dices[0].value) && dices.every(dice =>dice.frozen)
  if(gameWon && !won){
    setWon(true)
    setBestTime(prevBestTime => prevBestTime === 0 ? time : Math.min(prevBestTime, time))
  }

  function rollDices(){
    if(won){
      setRoll(0)
      setDices(generateDices())
      setWon(false)
      setTime(0)
      return
    }else{
      setRoll(prevRoll => prevRoll + 1)
      setDices(prevDices => {
        return prevDices.map(dice => {
          return dice.frozen ? dice : {...dice, value: (Math.ceil(Math.random() * 6))}
        })
      })
    }
  }

  function toggleFreeze(index){
     setDices(prevDices => {
      return prevDices.map((dice,i) => {
        return i === index ? {...dice, frozen: !dice.frozen} : dice  
      })
     })
  }

  const diceElements = dices.map((dice, index) => {
    return (
      <Dice onClick={() => toggleFreeze(index)} frozen={dice.frozen} key={index} value={dice.value} />
    )
  })
  
  
  return (
    <main>
      {won && <Confetti 
        width={window.innerWidth}
        height={window.innerHeight}
        recycle={true}
        numberOfPieces={500}
      />} 
      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same. 
        Click each die to freeze it at its current value between rolls.
        <br/>
        Try to get the fastest time!
      </p>
      <div className="wrapper-stats">
        <h3 className="rolls">
          Rolls:
          <p>{roll}</p>
        </h3>
        <h3 className="time">
          Time:
          <p>{formatTime(time)}</p>
        </h3>
        <h3 className="best-time">
          Best Time:
          <p>{formatTime(bestTime)}</p>
        </h3>
      </div>
      <div className="dice-container">
        {diceElements}
      </div>
      <button onClick={rollDices} className="dice-btn">{won ? "new game" : "roll dice"}</button>
    </main>
  )
}

