//https://pokeapi.co/api/v2/pokemon?limit=50
import { useEffect, useState } from "react";
import styled from "styled-components";
import { Link } from "react-router";

type PokemonIp = {
    name: string;
    url: string;
};

type ApiResponse = {
    count: number;
    next: string;
    previous: string;
    results: PokemonIp[];
};

const FlexBox = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 60px;
    
    a{
        text-decoration: none;
        color: #333;
    }
`;


const Card = styled.div`
    display: flex;
    flex-direction: column;
    border-radius: 10px;
    box-shadow:
        0 1px 3px rgba(0, 0, 0, 0.12),
        0 1px 2px rgba(0, 0, 0, 0.24);
    text-align: center;
    width: 200px;
    

    &:hover {
        transform: translateY(-20px);
        transition: 0.5s;
    }
`;

const Header = styled.div`
    text-align: center;
    font-weight: bold;
    font-size: 80px;
`;

function Home() {
    const [loading, setLoading] = useState(true);
    const [pokemon, setPokemon] = useState<PokemonIp[]>([]);

    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon?limit=50")
            .then((res) => res.json())
            .then((data: ApiResponse) => {
                setPokemon(data.results);
                setLoading(false);
            });
    }, []);

    return (
        <>
            <Header>POKEMON</Header>
            <div>
                {loading ? (
                    <div>Loading...</div>
                ) : (
                    <>
                        <FlexBox>
                            {pokemon.map((item, index) => {
                                return (
                                    <Link to={`/detail/${index + 1}`}>
                                        <Card key={index}>
                                            <img
                                                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                                            />
                                            {item.name}
                                        </Card>
                                    </Link>
                                )
                            })}
                        </FlexBox>
                        ;
                    </>
                )}
            </div>
        </>
    );
}

export default Home;
