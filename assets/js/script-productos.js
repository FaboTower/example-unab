const baseUrl = 'http://localhost:3000';
document.addEventListener('DOMContentLoaded', async () => {
    const contenedor = document.getElementById('contenedor');
    contenedor.innerHTML = 'Cargando...';

    try {
        const response = await fetch(`${baseUrl}/api/productos`);
        if (!response.ok) {
            throw new Error('Error en la búsqueda de los productos');
        }
        const data = await response.json();
        contenedor.innerHTML = '';

        data.forEach(producto => {
            contenedor.innerHTML += `
                <div>
                    <h2>${producto.nombre}</h2>
                    <p>Precio: $${producto.precio}</p>
                    <p>Categoría: ${producto.categoria}</p>
                </div>
            `;
        });

        
        } catch (error) {
        contenedor.innerText = `Error: ${error.message}`;
    }
});