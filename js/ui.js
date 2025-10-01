import { getAllPlans, getActivePlanName } from './state.js';

// Selectores del DOM
const mainContent = document.getElementById('main-content');
const initialUploadScreen = document.getElementById('initial-upload-screen');
const routineContainer = document.getElementById('routine-container');
const daySelectorContainer = document.getElementById('day-selector');
const activePlanSelector = document.getElementById('active-plan-selector');
const savedPlansList = document.getElementById('saved-plans-list');

export const renderApp = (planData) => {
    if (!planData || !planData.plan_semanal) {
        showInitialUploadScreen();
        return;
    }
    mainContent.classList.remove('hidden');
    initialUploadScreen.classList.add('hidden');
    renderDaySelector(planData.plan_semanal);
    renderRoutine(planData, 'Todos');
};

export const showInitialUploadScreen = () => {
    mainContent.classList.add('hidden');
    initialUploadScreen.classList.remove('hidden');
};

export const renderRoutine = (planData, selectedDay = "Todos") => {
    if (!routineContainer || !planData || !planData.plan_semanal) return;
    routineContainer.innerHTML = '';
    routineContainer.className = selectedDay === "Todos" ? 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8' : 'flex justify-center';

    const daysToRender = selectedDay === "Todos" ?
        planData.plan_semanal :
        planData.plan_semanal.filter(dia => dia.dia === selectedDay);

    daysToRender.forEach(dia => routineContainer.insertAdjacentHTML('beforeend', renderDayCard(dia, selectedDay !== "Todos")));
    addAccordionListeners();
};

export const renderDaySelector = (planSemanal) => {
    if (!daySelectorContainer) return;
    const days = ["Todos", ...planSemanal.map(d => d.dia)];
    daySelectorContainer.innerHTML = days.map(day =>
        `<button class="day-filter-btn px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-200 
            ${day === 'Todos' ? 'bg-lime-400 text-slate-900' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}"
            data-day="${day}">${day}</button>`
    ).join('');
};

export const renderPlansModalContent = () => {
    const allPlans = getAllPlans();
    const activePlanName = getActivePlanName();
    activePlanSelector.innerHTML = allPlans.map(plan => `<option value="${plan.name}" ${plan.name === activePlanName ? 'selected' : ''}>${plan.name}</option>`).join('');
    savedPlansList.innerHTML = allPlans.map(plan => `<div class="flex justify-between items-center bg-slate-700 p-2 rounded-md"><span>${plan.name}</span>${plan.name !== "Plan por Defecto" ? `<button class="delete-plan-btn text-red-500 hover:text-red-400 text-xs font-bold" data-plan-name="${plan.name}">ELIMINAR</button>` : '<span class="text-xs text-slate-400">POR DEFECTO</span>'}</div>`).join('');
};


// --- Funciones de renderizado auxiliares (no se exportan directamente) ---

function renderDayCard(dia, isSingleView) {
    let cardClasses = `bg-slate-800/50 border border-slate-700 rounded-2xl p-6 shadow-lg backdrop-blur-sm flex flex-col ${isSingleView ? 'w-full max-w-4xl' : 'transform transition-transform duration-300 hover:-translate-y-1'}`;
    let contentHTML = `
        <div>
            <h2 class="text-2xl font-bold text-lime-400">${dia.dia}: ${dia.enfoque}</h2>
            <p class="text-slate-400 mt-1 mb-4">${dia.objetivo}</p>
        </div>
        <div class="flex-grow space-y-6">
            ${dia.calentamiento ? renderSection("Calentamiento", dia.calentamiento) : ''}
            ${dia.parte_principal ? renderMainSection(dia.parte_principal) : ''}
            ${dia.enfriamiento ? renderSection("Enfriamiento", dia.enfriamiento) : ''}
            ${dia.sesion_movilidad ? renderSection("Sesión de Movilidad", dia.sesion_movilidad, true) : ''}
            ${dia.recomendaciones ? renderRecommendations("Recomendaciones", dia.recomendaciones) : ''}
        </div>`;
    return `<div class="${cardClasses}">${contentHTML}</div>`;
}

function renderSection(title, exercises, isMobility = false) {
    if (!exercises || exercises.length === 0) return '';
    return `<div><h3 class="text-lg font-semibold text-white">${title}</h3><div class="space-y-2 mt-2">${exercises.map(ex => isMobility ? renderMobilityItem(ex) : renderExerciseAccordion(ex)).join('')}</div></div>`;
}

function renderMainSection(mainPart) {
    if (!mainPart) return '';
    if (Array.isArray(mainPart)) return renderSection("Parte Principal", mainPart);
    if (mainPart.tipo === "Circuito") return renderCircuitSection("Parte Principal", mainPart);
    return '';
}

function renderCircuitSection(title, circuit) {
    return `<div><h3 class="text-lg font-semibold text-white mt-4">${title}</h3><div class="text-sm text-gray-400 bg-slate-900/50 p-3 rounded-md my-2"><strong>Tipo:</strong> ${circuit.tipo} | <strong>Rondas:</strong> ${circuit.rondas} | <strong>Descanso entre Rondas:</strong> ${circuit.descanso_entre_rondas}</div><div class="space-y-2 mt-2">${circuit.ejercicios.map(renderExerciseAccordion).join('')}</div></div>`;
}

function renderExerciseAccordion(exercise) {
    let details = [];
    if (exercise.series && exercise.repeticiones) details.push(`${exercise.series}x${exercise.repeticiones}`);
    else if (exercise.tiempo) details.push(exercise.tiempo);
    else if (exercise.repeticiones) details.push(`${exercise.repeticiones} reps`);
    if (exercise.descanso) details.push(`${exercise.descanso} descanso`);
    const detailsString = details.length > 0 ? `(${details.join(' | ')})` : '';
    return `<div class="border border-slate-700 rounded-lg"><button class="accordion-toggle w-full flex justify-between items-center p-4 text-left bg-slate-700/50 hover:bg-slate-700 transition"><span class="font-semibold text-white">${exercise.nombre_ejercicio} ${detailsString}</span><svg class="accordion-icon w-5 h-5 text-lime-400 transition-transform transform" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg></button><div class="accordion-content bg-slate-900/50 px-4 pb-4"><div class="pt-4 border-t border-slate-700 space-y-2 text-sm">${renderExerciseDetails(exercise)}</div></div></div>`;
}

function renderExerciseDetails(exercise) {
    const renderDetailItem = (label, value) => {
        if (!value) return '';
        if (Array.isArray(value)) {
            if (label === "Instrucciones") return `<div><strong class="text-slate-300">${label}:</strong> <ol class="list-decimal list-inside mt-1 space-y-1">${value.map(item => `<li>${item}</li>`).join('')}</ol></div>`;
            if (label === "Fallos Comunes y Correcciones") return `<div><strong class="text-slate-300">${label}:</strong> <ul class="list-disc list-inside mt-1 space-y-2">${value.map(item => `<li><strong class="text-red-500">Fallo:</strong> ${item.fallo}<br><strong class="text-lime-400/80">Corrección:</strong> ${item.correccion}</li>`).join('')}</ul></div>`;
            return `<div><strong class="text-slate-300">${label}:</strong> <ul class="list-disc list-inside mt-1">${value.map(item => `<li>${item}</li>`).join('')}</ul></div>`;
        }
        return `<div><strong class="text-slate-300">${label}:</strong> ${value}</div>`;
    };
    return `${renderDetailItem('Descanso', exercise.descanso)}${renderDetailItem('Músculos Principales', exercise.musculos_principales)}${renderDetailItem('Músculos Secundarios', exercise.musculos_secundarios)}${renderDetailItem('Instrucciones', exercise.instrucciones)}${renderDetailItem('Técnica de Respiración', exercise.tecnica_respiracion)}${renderDetailItem('Fallos Comunes y Correcciones', exercise.fallos_comunes_y_correcciones)}${renderDetailItem('Progresión', exercise.progresion)}${renderDetailItem('Regresión', exercise.regresion)}`;
}

function renderRecommendations(title, recommendations) {
    return `<div><h3 class="text-lg font-semibold text-white">${title}</h3><ul class="list-disc list-inside mt-2 space-y-1 text-slate-400 text-sm">${recommendations.map(rec => `<li>${rec}</li>`).join('')}</ul></div>`;
}

function renderMobilityItem(exercise) {
    let details = [];
    if (exercise.series) details.push(`${exercise.series} series`);
    if (exercise.repeticiones) details.push(`${exercise.repeticiones} reps`);
    if (exercise.tiempo) details.push(exercise.tiempo);
    if (exercise.descanso) details.push(`${exercise.descanso} descanso`);
    return `<div class="bg-slate-700/50 p-3 rounded-lg text-sm"><strong class="text-white">${exercise.nombre_ejercicio}</strong><span class="text-slate-400 text-xs"> (${details.join(' | ')})</span>${exercise.instrucciones ? `<p class="text-slate-300 mt-1 text-xs">${exercise.instrucciones.join(' ')}</p>` : ''}</div>`;
}

export function addAccordionListeners() {
    document.querySelectorAll('.accordion-toggle').forEach(button => button.addEventListener('click', () => {
        const content = button.nextElementSibling;
        button.classList.toggle('active');
        content.style.maxHeight = content.style.maxHeight ? null : content.scrollHeight + "px";
    }));
}

