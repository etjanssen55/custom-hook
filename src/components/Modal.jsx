
import useToggle from '../hooks/useToggle.jsx'
import useFetch from '../hooks/useFetch.jsx'

const modalStyles = {
    backgroundColor: '#fff',
    padding: '20px',
    border: '1px solid #ccc',
    maxWidth: '500px'
}

const Modal = () => {

    const url = 'https://swapi.dev/api/films/1'
    const { data, loading, error } = useFetch(url)


    // unaltered, useToggle would look like this:
    // const [ value, setTrue, setFalse, toggle ] = useToggle()
    // however, you can change or leave out any of the values,
    // like below:

    const [ isOpen, setOpen, setClose, toggle ] = useToggle(false)

    return (
        <div>
            <button onClick={toggle}>Toggle Modal</button>
            <button onClick={setOpen}>Open Modal</button>
            {isOpen &&
            <div style={modalStyles}>
                <h2>My Content</h2>
                {data && data.opening_crawl}
                {loading && 'Loading movie info...'}
                {error}
                <button onClick={setClose}>Close</button>
            </div>}
        </div>
    )
}

export default Modal
