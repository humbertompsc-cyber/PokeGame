const contenedor = document.getElementById('contenedor');
const totalMax = 151;

async function cargarPokes() {
    try {
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${totalMax}`);
        const datos = await respuesta.json();
        
        contenedor.innerHTML = '';
        
        for (const poke of datos.results) {
            await obtenerDetalle(poke.url);
        }
    } catch (error) {
        console.error('Error al cargar:', error);
        contenedor.innerHTML = '<div class="error">Error al conectar con la PokeAPI</div>';
    }
}

async function obtenerDetalle(url) {
    try {
        const respuesta = await fetch(url);
        const poke = await respuesta.json();
        renderizarPoke(poke);
    } catch (error) {
        console.error('Error en detalle:', error);
    }
}

function renderizarPoke(poke) {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'tarjeta';
    
    const statsHtml = poke.stats.map(s => `
        <div class="stat-item">
            <span class="stat-label">${traducirStat(s.stat.name)}</span>
            <span class="stat-valor">${s.base_stat}</span>
        </div>
    `).join('');

    tarjeta.innerHTML = `
        <img src="${poke.sprites.other['official-artwork'].front_default}" alt="${poke.name}">
        <div class="nombre">${poke.name}</div>
        <div class="stats">
            ${statsHtml}
        </div>
    `;
    
    contenedor.appendChild(tarjeta);
}

function traducirStat(nombre) {
    const diccionario = {
        'hp': 'Vida',
        'attack': 'Ataque',
        'defense': 'Defensa',
        'special-attack': 'At. Esp',
        'special-defense': 'Def. Esp',
        'speed': 'Velocidad'
    };
    return diccionario[nombre] || nombre;
}

cargarPokes();
