//https://pokeapi.co/api/v2/pokemon/${id}
import { useEffect, useState } from "react";
import { useParams } from "react-router";

type PokemonData = {
    name: string;
    id: number;
    height: number;
};


function Detail() {
    const [pokemonDetail, setPokemonDetail] = useState<PokemonData | null>(null);
    const [loading, setLoading] = useState(true);

    const { id } = useParams();

    useEffect(() => {
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setPokemonDetail(data);
                setLoading(false);
            });
    }, [id]);

    if  (loading) {
        return <>Loding...</>
    }

    if (!pokemonDetail){
        return <>Not Found!</>
    }

    return (
        <>
            {loading ? (
                <div>Loading..</div>
            ) : (
                <div>
                    <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`} />
                    <div>{pokemonDetail.name}</div>
                    <div>number : {pokemonDetail.id}</div>
                    <div>height: {pokemonDetail.height}</div>
                </div>
            )}
        </>
    );
}

export default Detail;
