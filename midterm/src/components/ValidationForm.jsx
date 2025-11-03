import React, { useState } from "react"
import './ValidationForm.css'

function ValidationForm() {

    const [name, setName] = useState("JANE APPLESEE")
    const [cardNumber, setCardNumber] = useState("0000 0000 0000 0000")
    const [month, setMonth] = useState("MM")
    const [year, setYear] = useState('YY')

    const onChangeText = (e) => {
      setName(e.target.value)
    }

    const onChangeCardNumber = (e) => {
      setCardNumber(e.target.value)
    }

    const onChangeMonth = (e) => {
      setMonth(e.target.value)
    }

    const onChangeYear = (e) => {
      setYear(e.target.value)
    }
   
  return (
    <>
    <div className="card-front">
      <div className="cardNumber">{cardNumber}</div>
      <div className="cardholderName">{name}</div>  
      <div className="card-exp_date">
        <div className="cardMonth">{month}/{year}</div>
      </div>
    </div>
    <div>Card Number</div>
    <input type="number" value={cardNumber} onChange={onChangeCardNumber} placeholder="e.g. 1234 5678 9123 0000" />

    <div>CARDHOLDER NAME</div>
    <input type="text" value={name} onChange={onChangeText} placeholder="e.g. Jane Appleseed" />

    <div>EXP. DATE (MM/YY)</div>
    <div className="exp_date-container">
    <input className="exp_date" type="number" value={month} onChange={onChangeMonth} placeholder="MM"/>
    <input className="exp_date"type="number" value={year} onChange={onChangeYear} placeholder="YY"/>

    </div>

    </>
  )
}

export default ValidationForm