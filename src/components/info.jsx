import React from 'react'
import { useState } from 'react'
import '../App'

function InfoCrad() {
    const [count, setCount] = useState(0)

    const [name, setName] = useState('')
    const [surname, setSurname] = useState('')
    const [age, setAge] = useState('')


    return(
        <div className="card">
            <h2>Mening ismim - {name} <br />
                Familyam - {surname} <br />
                Yoshim - {age}
            </h2> <br />
            <div className="buttons">
                <button onClick={() => setCount(count + 1)}>Increment</button>
                <button onClick={() => setCount(count - 1)}>Decrement</button>
                <button onClick={() => setCount(0)}>Restart</button>
            </div>
            <p className='counted'>{count}</p> <br />
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Ismingiz'/> <br /> <br />
            <input type="text" value={surname} onChange={(e) => setSurname(e.target.value)} placeholder='Familyangiz'/> <br /> <br />
            <input type="text" value={age} onChange={(e) => setAge(e.target.value)} placeholder='Yoshingiz'/> <br />
        </div>
    )
}

export default InfoCrad