import React from 'react'
import './SpinButton.css'
export default function SpinButton(props) {
    const {members, setWinner} = props;

    const getWinner = () => {
        const r = Math.floor(Math.random() * members.length);
        const winnerName = members[r].name; 
        setWinner(winnerName);
    }

  return (
    <div className='spin-div'>
      <button className='spin-btn' onClick={getWinner}>
        <b>Spin the Wheel</b>
      </button>
    </div>
  )
}
