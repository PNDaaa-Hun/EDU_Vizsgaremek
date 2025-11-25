import './Register.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Register() {
    const [id, setId] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        navigate('/students')

    }

    return (
        <div className='container'>
            <h1>Bejelentkezés</h1>

            <form className='registers' onSubmit={handleSubmit}>
                <div>
                    <h4>Azonosító</h4>
                    <label htmlFor="userId" style={{display: "none"}}>Azonosító</label>
                    <input
                        id="userId"
                        type="text"
                        value={id}
                        required
                        onChange={(e) => setId(e.target.value)}
                    />
                </div>

                <div>
                    <h4>Jelszó</h4>
                    <label htmlFor="password" style={{display: "none"}}>Jelszó</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        required
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button type="submit">Bejelentkezés</button>
            </form>
        </div>
    )
}

export default Register
