import React, { useEffect, useRef, useState } from 'react'
import './generator.css'
import copy from '../assets/copy.png'
import weak from '../assets/weak.png'
import moderate from '../assets/moderate.png'
import strong from '../assets/strong.png'



function Generator() {

  const [number, setnumber] = useState(false)
  const [character, setCharacter] = useState(false)
  const [passlength, setPasslength] = useState([6])
  const [password, setPassword] = useState("")
  const copied = useRef(null)

  const generator = () => {
    try {
      let generated = ""
      let alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
      if (character) {
        alphabets += "@#$&*~"
      }
      if (number) {
        alphabets += "0123456789"
      }
      for (let i = 1; i <= passlength; i++) {
        let value = Math.floor(Math.random() * alphabets.length)
        generated += alphabets.charAt(value)
      }
      setPassword(generated)


    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    generator()
    passtype()

  }, [number, character, passlength])

  function passCopy() {
    copied.current?.select()
    window.navigator.clipboard.writeText(password)

  }
  const passtype = () => {
    if (password.length <= 8) {
      // setType(`${copy} Weak Password`)
      return <>
        <p className='type'><img src={weak} alt="" />Weak Password</p>
      </>

    }
    if (password.length < 14) {
      return <>
        <p className='type'><img src={moderate} alt="" />Moderate Password</p>
      </>

    }
    if (password.length >= 14) {
      return <>
        <p className='type'><img src={strong} alt="" />Strong Password</p>
      </>
    }
  }

  // console.log(password);
  // console.log(passlength);
  return (
    <div className='maindiv'><h1>Password Generator </h1>

      <div className='display' >
        <input type="text" value={password} readOnly ref={copied} />
      </div>

      <div className='typecopy'>
        <div className='typediv'> <p>{passtype()}</p></div>
        <div className='copy'><img src={copy} alt="" />
          <button onClick={passCopy}>Copy</button>
        </div>
      </div>

      <div className='condtiondiv'>

        <input className='charlength' type="range" value={passlength} min={6} max={30} onChange={(e) => setPasslength(e.target.value)} />

        <div className='chardiv'>
          <label>Character Length: {passlength}</label>

          <div className='checkbox'>
            <input type="checkbox" value={number} onChange={() => { setnumber((prev) => !prev) }} /> <label htmlFor="">Numbers (0-9)</label>

            <input type="checkbox" value={character} onChange={() => { setCharacter((prev) => !prev) }} /> <label htmlFor="">Characters (!@#)</label>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Generator