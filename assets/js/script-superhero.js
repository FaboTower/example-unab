
const baseUrl = 'http://localhost:3000/api';
document.getElementById('btnSearch').addEventListener('click', async () => {
    const heroName = document.getElementById('inputHero').value;
    
    
    const heroInfoDiv = document.getElementById('heroInfo');
    heroInfoDiv.innerHTML = 'Cargando...';

    try {
        const response = await fetch(`${baseUrl}/superhero/${heroName}`);
        if (!response.ok) {
            throw new Error('Error en la búsqueda del héroe');
        }
        const data = await response.json();
                    console.log(data);

        if (data.results && data.results.length > 0) {
            const hero = data.results[0];
            heroInfoDiv.innerHTML = `
                <h2>${hero.name}</h2>
                <img src="${hero.image.url}" alt="${hero.name}">
                <p>Alias: ${hero.biography.aliases.join(', ')}</p>
                <p>Publicado por: ${hero.biography.publisher}</p>
                <p>Primera aparición: ${hero.biography.firstAppearance}</p>
                <p>Altura: ${hero.appearance.height.join(', ')}</p>
                <p>Peso: ${hero.appearance.weight.join(', ')}</p>
                <p>Inteligencia: ${hero.powerstats.intelligence}</p>
                <p>Fuerza: ${hero.powerstats.strength}</p>
                <p>Velocidad: ${hero.powerstats.speed}</p>
                <p>Resistencia: ${hero.powerstats.durability}</p>
                <p>Poder: ${hero.powerstats.power}</p>
                <p>Combate: ${hero.powerstats.combat}</p>
            `;
            console.log(hero);
        }
        else if (data !== null ) {
            const hero = data;
            heroInfoDiv.innerHTML = `
                <h2>${hero.name}</h2>
                <img src="${hero.image.url}" alt="${hero.name}">
                <p>Alias: ${hero.biography.aliases.join(', ')}</p>
                <p>Publicado por: ${hero.biography.publisher}</p>
                <p>Primera aparición: ${hero.biography.firstAppearance}</p>
                <p>Altura: ${hero.appearance.height.join(', ')}</p>
                <p>Peso: ${hero.appearance.weight.join(', ')}</p>
                <p>Inteligencia: ${hero.powerstats.intelligence}</p>
                <p>Fuerza: ${hero.powerstats.strength}</p>
                <p>Velocidad: ${hero.powerstats.speed}</p>
                <p>Resistencia: ${hero.powerstats.durability}</p>
                <p>Poder: ${hero.powerstats.power}</p>
                <p>Combate: ${hero.powerstats.combat}</p>
            `;
            console.log(hero);
        } 
        else {
            heroInfoDiv.innerHTML = 'Héroe no encontrado';
        }
    } catch (error) {
        heroInfoDiv.innerHTML = `Error: ${error.message}`;
    }
}
);