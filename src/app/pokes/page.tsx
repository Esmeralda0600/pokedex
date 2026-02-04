import Image from "next/image";
import Link from "next/link";

const ids = Array.from({ length: 151 }, (_, i) => i + 1); // 1–20

async function getPokemon(id: number) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function PokesPage() {
  const pokemons = await Promise.all(
    ids.map(async (id) => {
      const data = await getPokemon(id);
      return {
        id,
        name: data?.name,
        image: data?.sprites.other["official-artwork"].front_default,
      };
    })
  );

  return (
    <div className="grid grid-cols-1 
  sm:grid-cols-2 
  md:grid-cols-3 
  lg:grid-cols-4 
  gap-4 sm:gap-6
  p-4 sm:p-6 lg:p-8
  min-h-svh bg-amber-500/10">
      {pokemons.map((p) => (
        <Link
          key={p.id}
          href={`/pokes/${p.id}`}
          className="m-4"
        >
          <div className="text-center flex flex-col gap-2 bg-white rounded-lg shadow-md hover:scale-105 transition">

            {p.image ? (
              <div className=" relative 
  h-40 sm:h-48 lg:h-56 
  bg-gradient-to-b from-amber-100 to-transparent">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-contain p-6"
                />
              </div>

              
            ) : (
              <div className="h-64 flex items-center justify-center">
                Imagen no disponible
              </div>
            )}

            <div className="p-4">
                <p className="text-xs text-gray-400">#{p.id}</p>
              <h3 className="text-lg font-semibold capitalize">
                {p.name}
              </h3>
            </div>
          </div>
          
        </Link>
      ))}
    </div>
  );
}
