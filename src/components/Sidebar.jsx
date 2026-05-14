import { useState } from "react";


const Sidebar = () => {
    const [contador, setContador] = useState(0)

    function aumentarContador() {
        setContador((numeroActual) => numeroActual + 1)
    }

    function reiniciarContador() {
        setContador(0)
    }

    function disminuirContador() {
    setContador((numeroActual) => {
        if (numeroActual <= 0) {
            alert("El contador no puede ser menor a 0")
            return 0
        }

        return numeroActual - 1
    })
}

    return (

        <aside>
            <h2>SideBar</h2>
            <p>Este Sidebar registra la cantidad de clicks</p>


            <div>
                <p>Cantidad de clicks</p>
                <p>{contador}</p>
            </div>

            <div>

                <button
                    onClick={aumentarContador}
                    className="w-full bg-blue-700 text-white py-2
            rounded-lg hover:bg-black transition">
                    Aumentar
                </button>

                <button
                    onClick={disminuirContador}
                    className="w-full bg-green-400 text-white py-2
            rounded-lg hover:bg-blue-500 transition">
                    Disminuir
                </button>

                <button
                    onClick={reiniciarContador}
                    className="w-full bg-yellow-500 text-white py-2
            rounded-lg hover:bg-red-700 transition">
                    Reiniciar
                </button>

                


            </div>
        </aside>

    );
};

export default Sidebar