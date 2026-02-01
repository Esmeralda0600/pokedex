//https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/dream-world/150.svg

import Link from "next/link"
import Image from "next/image"

const ids=[
  1,
  25,
  6,
  778,
  133,
  448,
  94,
  197,
  132,
  143,

];

export default function PokesLayout({
 children
}: {
 children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col" >
            <nav className="w-full flex items-center justify-center bg-gray-500 p-4 gap-4 mb-1 sm:px-4 lg:px-8">
                <div className="flex flex-1 items-center sm:flex-col lg:flex-row lg:justify-center gap-2 sm:items-stretch sm:justify-start  ">
                     

                    {
                        ids.map((id) => (
                            <Link
                                key={id}
                                href={`/pokes/${id}`}
                                className="px-4 py-2 rounded-full bg-amber-500 text-white font-semibold hover:bg-amber-600 transition"
                            >
                               #{id}
                                
                            </Link>
                        ))
                    }
                </div>
            </nav>

            <div>
                {children}
            </div>
            <footer className="bg-gray-500 border-t">
                <div className="w-full mx-auto px-6 py-3 text-md text-gray-200 text-center ">
                    {new Date().getFullYear()} Catálogo Pokemón  - <Link href="https://pokeapi.co/" className="hover:underline">POKE API</Link>
                </div>
            </footer>
        </div>
  );
}