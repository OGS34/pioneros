const fichasListas = {
    lista1: {
        etiqueta: 'Lista 1 • Candidato a Presidente',
        presidente: 'Carlo Abel Villacorta Ruiz',
        lema: '',
        cargos: [
            { cargo: 'Vicepresidente', valor: 'Edwing Emigdio Saldaña Vargas' },
            { cargo: 'Secretario', valor: 'Luis Antonio Loayza Miranda' },
            { cargo: 'Tesorero', valor: 'Andrés Armas Menacho' },
            {
                cargo: 'Vocales',
                items: [
                    'Victor Alberto Oliva Angulo',
                    'José Manuel Perales Candiotti',
                    'Jose Luis Alarcón Camacho',
                    'Agustín Alejandro Yaya Egoavil (Pionero en el extranjero)'
                ]
            }
        ],
        sublema: ''
    },
    lista2: {
        etiqueta: 'Lista 2 • Candidato a Presidente',
        presidente: 'Herbert Matheus Ñaupa',
        lema: '“40 años de historia, una sola hermandad, un mismo legado”',
        cargos: [
            { cargo: 'Vicepresidente', valor: 'Pedro Villanueva Nole' },
            { cargo: 'Secretario', valor: 'Walter Sánchez Padilla' },
            { cargo: 'Tesorero', valor: 'Edwin Villa López' },
            { cargo: 'Primer Vocal', valor: 'Edson Cerrón Lazo' },
            { cargo: 'Segundo Vocal', valor: 'Ernesto López Caycho' }
        ],
        sublema: 'PIONEROS SOMOS TODOS • Unidad • Integración • Hermandad • Servicio'
    },
    lista3: {
        etiqueta: 'Lista N.° 3 • Candidato a Presidente',
        presidente: 'César Pinzón',
        lema: '“Unidos por los 40 años de nuestra Promoción, con visión de legado y patrimonio institucional”',
        cargos: [
            { cargo: 'Vicepresidente', valor: 'José Velásquez' },
            { cargo: 'Secretario', valor: 'Martín Zúñiga' },
            { cargo: 'Tesorero', valor: 'Aldo Chang' },
            { cargo: 'Vocal', valor: 'Jario Sandoval' },
            { cargo: 'Vocal', valor: 'Rully Salazar' },
            { cargo: 'Vocal', valor: 'Richard Florian' },
            { cargo: 'Comunicaciones y Protocolos', valor: 'Yersin Díaz' },
            { cargo: 'Relaciones Internacionales', valor: 'José Ortega' }
        ],
        sublema: ''
    }
};

const modalFicha = document.getElementById('modal-ficha');
const fichaEtiqueta = document.getElementById('ficha-etiqueta');
const fichaTitulo = document.getElementById('ficha-titulo');
const fichaLema = document.getElementById('ficha-lema');
const fichaCuerpo = document.getElementById('ficha-cuerpo');
const fichaSublema = document.getElementById('ficha-sublema');

function abrirDetalleLista(clave) {
    const data = fichasListas[clave];
    if (!data) return;

    fichaEtiqueta.textContent = data.etiqueta;
    fichaTitulo.textContent = data.presidente;

    if (data.lema) {
        fichaLema.textContent = data.lema;
        fichaLema.classList.remove('oculto');
    } else {
        fichaLema.textContent = '';
        fichaLema.classList.add('oculto');
    }

    fichaCuerpo.innerHTML = data.cargos
        .map((item) => {
            if (item.items) {
                const lis = item.items.map((nombre) => `<li>${nombre}</li>`).join('');
                return `
                    <div class="ficha-fila">
                        <span class="ficha-cargo">${item.cargo}</span>
                        <ul class="ficha-lista-ul">${lis}</ul>
                    </div>
                `;
            }
            return `
                <div class="ficha-fila">
                    <span class="ficha-cargo">${item.cargo}</span>
                    <span class="ficha-persona">${item.valor}</span>
                </div>
            `;
        })
        .join('');

    if (data.sublema) {
        fichaSublema.textContent = data.sublema;
        fichaSublema.classList.remove('oculto');
    } else {
        fichaSublema.textContent = '';
        fichaSublema.classList.add('oculto');
    }

    modalFicha.classList.remove('oculto');
}

function cerrarDetalleLista() {
    modalFicha.classList.add('oculto');
}

modalFicha.addEventListener('click', (e) => {
    if (e.target === modalFicha) {
        cerrarDetalleLista();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalFicha.classList.contains('oculto')) {
        cerrarDetalleLista();
    }
});