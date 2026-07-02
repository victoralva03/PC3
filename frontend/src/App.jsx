import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

    const [texto, setTexto] = useState("");

    const [universidades, setUniversidades] = useState([]);

    useEffect(() => {

        const buscar = async () => {

            try {

                const res = await axios.get("/api/universidades", {
                        params: {
                            nombre: texto
                        }
                    }
                );

                setUniversidades(res.data);

            } catch (error) {

                console.log(error);

            }

        };

        buscar();

    }, [texto]);

    return (

        <div className="contenedor">

            <h1>Universidades del Perú</h1>

            <input
                type="text"
                placeholder="Buscar universidad..."
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
            />

            <ul>

                {universidades.map((u, i) => (

                    <li key={i}>

                        <h3>{u.name}</h3>

                        <p>{u.country}</p>

                        <a
                            href={u.web_pages[0]}
                            target="_blank"
                            rel="noreferrer"
                        >
                            {u.web_pages[0]}
                        </a>

                    </li>

                ))}

            </ul>

        </div>

    );

}

export default App;