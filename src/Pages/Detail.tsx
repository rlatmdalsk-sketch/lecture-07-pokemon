//https://pokeapi.co/api/v2/pokemon/${id}
import { useEffect, useState } from "react";
import { useParams } from "react-router";

type PokemonData = {
    name: string,
    id: string,
    height:number,
}

type ApiResponse = {
    abilities: PokemonData[];
}


function Detail() {
    const [pokemonDetail, setPokemonDetail] = useState<PokemonData[]>([])
    const [loading, setLoading] = useState(true)

    const id = useParams()

    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon/${id}")
            .then(res => res.json())
            .then((data) => {
                setPokemonDetail(data)
                setLoading(false)
            })
    }, [id]);

    return <>
        <div>
            {loading ? <div>Loading...</div> : <div>안녕</div>}
        </div>
    </>
}

export default Detail;