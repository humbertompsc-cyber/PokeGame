async function obtenerPokemones() {
    try {
        const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
        const datos = await respuesta.json();
        console.log('Total pokemones:', datos.results.length);
        
        // Probar el primero
        const primerPokemon = await fetch(datos.results[0].url);
        const detalle = await primerPokemon.json();
        console.log('Primer pokemon:', detalle.name);
        console.log('Estadisticas:', detalle.stats.map(s => `${s.stat.name}: ${s.base_stat}`).join(', '));
    } catch (error) {
        console.error('Error en la prueba:', error);
    }
}

obtenerPokemones();
