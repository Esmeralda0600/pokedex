import React from 'react'
import Link from "next/link";


interface PokeInterface{
    params:{
        id: string;
    }
}

export default async function PokesPage(props:PokeInterface) {
    const {id} = await props.params;
    const datos = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
    const data = await datos.json();


  return (
    <div className="flex justify-center items-center min-h-svh bg-gradient-to-br from-amber-100 to-orange-200">
      <div className="max-w-180 mx-auto ">
        <Link
  href="/pokes"
  className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full 
             bg-amber-500 text-white font-semibold hover:bg-amber-600 transition"
>
  ← Volver
</Link>

        <div className="relative flex flex-col text-gray-700 bg-white shadow-md bg-clip-border rounded-xl w-96">
          <div className="relative h-80 bg-gradient-to-b from-amber-200 to-transparent">
            <img
              src={data.sprites.other["official-artwork"].front_default}
              alt="card-image" className="absolute inset-0 w-full h-full object-contain drop-shadow-2xl" />
          </div>
          <div className="p-6 text center">
            <div className="flex items-center justify-between mb-2">
              <p className="block font-sans text-3xl antialiased font-bold leading-relaxed text-blue-gray-900">
                Pokemón {data.forms[0].name}
              </p>
               <p className="text-gray-500 text-sm mt-1">
          Pokédex #{data.id}
        </p>
        
            </div>

          </div>

        </div>
      </div>
    </div>
  )
  
}
