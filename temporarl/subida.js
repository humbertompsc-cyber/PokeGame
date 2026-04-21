import { config, imgbbKey } from '../base.js';

async function subirImagen(archivo) {
    const cuerpo = new FormData();
    cuerpo.append('image', archivo);
    
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${imgbbKey}`, {
        method: 'POST',
        body: cuerpo
    });
    
    return await res.json();
}

async function guardarDato(nombre, url) {
    const res = await fetch(`https://firestore.googleapis.com/v1/projects/${config.projectId}/databases/(default)/documents/fotos`, {
        method: 'POST',
        body: JSON.stringify({
            fields: {
                nombre: { stringValue: nombre },
                url: { stringValue: url }
            }
        })
    });
    return await res.json();
}

async function inicio() {
    console.log('Sistema listo para conectar');
}

inicio();
