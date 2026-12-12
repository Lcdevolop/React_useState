import React from 'react'
import { useState } from 'react'

function Click() {
    const [count, setCount] = useState(0)


    return (
        <div className="event">
            <p>You clicked {count} times</p>
            <button onClick={() => setCount(count + 1)}>Click Me</button>
            <button onClick={() => setCount(count - 1)}>Decrease</button>
            <button onClick={() => setCount(count === '0')}>Restart</button>
        </div>
    )
}

export default Click