const ContainerItemHomeworks = document.querySelector('div.container-items-homeworks');
const overlay = document.querySelector('div.overlay');
const contentModal = document.querySelector('div.content-modal');

let registroTareasOriginal = [
	{
		title: 'layout de pagina',
		priority: 'alta',
		status: 'true',
	},
	{
		title: 'colores y tipigrafia',
		priority: 'baja',
		status: 'true',
	},
	{
		title: 'scafolding',
		priority: 'media',
		status: 'false',
	},
];
let registroTareas = [...registroTareasOriginal];

renderiazarTarea();

function agregarTarea(e) {
	e.preventDefault();
	const { title, priority, status } = e.target;

	const nuevaTarea = {
		title: title.value,
		priority: priority.value,
		status: status.value,
	};

	registroTareasOriginal.push(nuevaTarea);
	registroTareas = [...registroTareasOriginal];
	e.target.reset();
	renderiazarTarea();
}

function renderiazarTarea() {
	let cardItem = '';
	registroTareas.forEach((element, index) => {
		cardItem += `<div class="CardItem">
            <div class="index">
                <span>${index + 1}</span>
            </div>
            <hr/>
            <div class="item-element-list">
                <h6>${element.title}</h6>
            </div>
            <hr/>
            <div class="item-element-list">
                <div class="chip ${element.priority}">
                    ${element.priority}
                </div>
            </div>
            <hr/>
            <div class="item-element-list">
                <label class="switch">
                    ${ element.status == 'true'
						? `<input type="checkbox" checked onClick="cambiarValor(${index},${element.status})">`
						: `<input type="checkbox" onClick="cambiarValor(${index},${element.status})">`
						}
                    <span class="slider round"></span>
                </label>
            </div>
        </div>`;
	});

	ContainerItemHomeworks.innerHTML = cardItem;
}

function filtrarPrioridades(e) {
	const { value } = e.target;

	if (value === 'todas') {
		registroTareas = [...registroTareasOriginal];
	} else {
		registroTareas = registroTareasOriginal.filter(
			(tarea) => tarea.priority === value,
		);
	}

	renderiazarTarea();
}

function resumenEstadistico() {
	let contentModalfinal = '';
	overlay.classList.add('open');
	const obj = {};
	const totalMedia = registroTareasOriginal.filter((e) => e.status == 'true');
	totalMedia.forEach((tarea) => {
		const prioridad = tarea.priority;
		if (!obj[prioridad]) {
			obj[prioridad] = 0;
		}
		obj[prioridad]++;
	});
	if (Object.keys(obj).length > 0) {
		for (let prioridad in obj) {
			contentModalfinal += `
            <p>Prioridad <strong>${prioridad}</strong>: ${obj[prioridad]} tarea(s) completadas</p>
        `;
		}
	} else {
		contentModalfinal = `<p>No hay tareas completadas.</p>`;
	}
	contentModal.innerHTML = contentModalfinal;
}

function cerrarModal() {
	overlay.classList.remove('open');
}

function cambiarValor(index, valorActual) {
	const nuevoValor =
		valorActual === true || valorActual === 'true' ? 'false' : 'true';
	registroTareas[index].status = nuevoValor;
	registroTareasOriginal[index].status = nuevoValor;
	renderiazarTarea();
}
