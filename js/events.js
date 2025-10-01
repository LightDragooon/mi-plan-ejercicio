import { getPlanByName, savePlansToStorage, saveActivePlanName, addPlan, deletePlan, setActivePlanName, DEFAULT_PLAN_NAME, getActivePlanName } from './state.js';
import { renderApp, renderPlansModalContent, renderRoutine, showInitialUploadScreen } from './ui.js';

// Selectores del DOM
const plansModal = document.getElementById('plans-modal');
const plansBtn = document.getElementById('plans-btn');
const closePlansModalBtn = document.getElementById('close-plans-modal');
const uploadPlanBtn = document.getElementById('upload-plan-btn');
const planFileInput = document.getElementById('plan-file-input');
const initialUploadBtn = document.getElementById('initial-upload-btn');
const activePlanSelector = document.getElementById('active-plan-selector');
const savedPlansList = document.getElementById('saved-plans-list');
const daySelectorContainer = document.getElementById('day-selector');

export function setupEventListeners() {
    plansBtn.addEventListener('click', () => {
        renderPlansModalContent();
        plansModal.classList.remove('hidden');
        plansModal.classList.add('flex');
    });

    closePlansModalBtn.addEventListener('click', () => {
        plansModal.classList.add('hidden');
        plansModal.classList.remove('flex');
    });

    uploadPlanBtn.addEventListener('click', () => planFileInput.click());
    initialUploadBtn.addEventListener('click', () => planFileInput.click());
    planFileInput.addEventListener('change', handleFileUpload);

    activePlanSelector.addEventListener('change', (e) => {
        setActivePlanName(e.target.value);
        saveActivePlanName();
        const planData = getPlanByName(getActivePlanName())?.data;
        if (planData) renderApp(planData);
    });

    savedPlansList.addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-plan-btn')) {
            const planNameToDelete = e.target.dataset.planName;
            if (confirm(`¿Eliminar el plan "${planNameToDelete}"?`)) {
                handleDeletePlan(planNameToDelete);
            }
        }
    });

    daySelectorContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('day-filter-btn')) {
            const selectedDay = e.target.dataset.day;
            daySelectorContainer.querySelectorAll('.day-filter-btn').forEach(b => {
                b.classList.remove('bg-lime-400', 'text-slate-900');
                b.classList.add('bg-slate-700', 'text-slate-300');
            });
            e.target.classList.add('bg-lime-400', 'text-slate-900');
            e.target.classList.remove('bg-slate-700', 'text-slate-300');
            const currentPlanData = getPlanByName(getActivePlanName())?.data;
            if (currentPlanData) renderRoutine(currentPlanData, selectedDay);
        }
    });
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const newPlanData = JSON.parse(e.target.result);
            if (!newPlanData.plan_semanal || !Array.isArray(newPlanData.plan_semanal)) {
                alert("El archivo JSON no tiene la estructura correcta.");
                return;
            }
            let newPlanName = prompt("Introduce un nombre para tu nuevo plan:", file.name.replace('.json', ''));
            if (newPlanName) {
                if (getPlanByName(newPlanName)) {
                    alert('Ya existe un plan con este nombre.');
                    return;
                }
                addPlan({ name: newPlanName, data: newPlanData });
                savePlansToStorage();
                setActivePlanName(newPlanName);
                saveActivePlanName();
                renderApp(newPlanData);
                if (plansModal.classList.contains('flex')) renderPlansModalContent();
            }
        } catch (error) {
            alert("Error al leer el archivo JSON.");
            console.error("JSON Parse Error:", error);
        }
    };
    reader.readAsText(file);
    event.target.value = null;
}

function handleDeletePlan(planNameToDelete) {
    deletePlan(planNameToDelete);
    savePlansToStorage();

    if (getActivePlanName() === planNameToDelete) {
        setActivePlanName(DEFAULT_PLAN_NAME);
        saveActivePlanName();
        const defaultPlanData = getPlanByName(DEFAULT_PLAN_NAME)?.data;
        if (defaultPlanData) renderApp(defaultPlanData);
        else showInitialUploadScreen();
    }
    renderPlansModalContent();
}

