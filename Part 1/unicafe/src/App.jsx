import { useState } from 'react'
import './App.css'

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const StatisticLine = ({ text, total }) => <p style={{ fontWeight: 'bold' }}>{text} {total}</p>

const Statistics = ({ good, neutral, bad }) => {
  const all = good + neutral + bad
  const average = all ? ((good * 1 + bad * -1) / all).toFixed(3) : 0
  const positive = all ? (100 * good / all).toFixed(3) : 0

  if (all) {
    return (
      <>
        <StatisticLine text={"good"} total={good} />
        <StatisticLine text={"neutral"} total={neutral} />
        <StatisticLine text={"bad"} total={bad} />
        <StatisticLine text={"all"} total={all} />
        <StatisticLine text={"average"} total={average} />
        <StatisticLine text={"positive " + positive.toString() + "%"} />
      </>
    )
  } else {
    return(<p>No feedback given</p>)
  }
}

// const RowTable = ({ text, total }) => { 
//   return (
//   <tr>
//     <th>{text}</th>
//     <th>{total}</th>
//   </tr>
//   ) 
// }
// const Statistics = ({ good, neutral, bad }) => {
//   const all = good + neutral + bad
//   const average = all ? ((good * 1 + bad * -1) / all).toFixed(3) : 0
//   const positive = all ? (100 * good / all).toFixed(3) : 0

//   if (all) {
//     return (
//       <table>
//         <tbody>
//         <RowTable text={"good"} total={good} />
//         <RowTable text={"neutral"} total={neutral} />
//         <RowTable text={"bad"} total={bad} />
//         <RowTable text={"all"} total={all} />
//         <RowTable text={"average"} total={average} />
//         <RowTable text={"positive "} total={positive.toString() + "%"} />
//         </tbody>
//       </table>
//     )
//   } else {
//     return (<p>No feedback given</p>)
//   }
// }

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const handleClick = (state, setter) => () => setter(state + 1)

  return (
    <div>
      <h2>give feedback</h2>
      <div>
        <Button onClick={handleClick(good, setGood)} text={"good"} />
        <Button onClick={handleClick(neutral, setNeutral)} text={"neutral"} />
        <Button onClick={handleClick(bad, setBad)} text={"bad"} />
      </div>
      <h2>statistics</h2>
      <div>
        <Statistics good={good} neutral={neutral} bad={bad} />
      </div>
    </div>
  )
}

export default App
