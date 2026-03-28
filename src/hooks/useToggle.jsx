
import { useState } from 'react'

const useToggle = (initialState = true) => {

    const [ value, setValue ] = useState(initialState)

    const setTrue = () => setValue(true)
    const setFalse = () => setValue(false)
    const toggle = () => setValue(prev => !prev)

    return [ value, setTrue, setFalse, toggle ]
}

export default useToggle