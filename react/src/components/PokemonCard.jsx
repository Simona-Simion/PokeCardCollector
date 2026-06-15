function PokemonCard({ nombre, tipo, imagen }) {
    return (

        <div className="
            bg-white
            border border-red-100
            rounded-3xl
            shadow-lg
            p-5
            w-64
            hover:scale-105
            hover:shadow-2xl
            transition
        ">

            <div className="
                bg-gradient-to-br
                from-red-50
                to-yellow-50
                rounded-2xl
                p-4
            ">
                <img
                    src={imagen}
                    alt={nombre}
                    className="w-full h-40 object-contain"
                />
            </div>

            <h2 className="text-2xl font-bold mt-4 text-slate-800">
                {nombre}
            </h2>

            <p className="text-slate-500 mt-1">
                Tipo:
                <span className="text-red-500 font-semibold ml-1">
                    {tipo}
                </span>
            </p>

        </div>

    );
}

export default PokemonCard;