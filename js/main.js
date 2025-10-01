import { getPlansFromStorage, getPlanByName, savePlansToStorage, saveActivePlanName, setAllPlans, setActivePlanName, DEFAULT_PLAN_NAME, DEFAULT_PLAN_PATH } from './state.js';
import { renderApp, showInitialUploadScreen } from './ui.js';
import { setupEventListeners } from './events.js';
import { initTools } from './tools.js';

document.addEventListener('DOMContentLoaded', () => {
    
    const initApp = async () => {

        // Función para iniciar el AudioContext de Tone.js tras una interacción del usuario.
        const startAudioContext = async () => {
            if (Tone.context.state !== 'running') {
                await Tone.start();
                console.log("AudioContext iniciado correctamente.");
            }
        };
        // Se añade un listener que se ejecuta UNA SOLA VEZ en el primer clic o toque.
        document.body.addEventListener('click', startAudioContext, { once: true });
        document.body.addEventListener('touchend', startAudioContext, { once: true });

        let allPlans = getPlansFromStorage();
        let activePlanName;

        if (allPlans.length > 0) {
            activePlanName = localStorage.getItem('gemaFitActivePlanName') || allPlans[0].name;
            const planData = allPlans.find(p => p.name === activePlanName)?.data;
            
            setAllPlans(allPlans);
            setActivePlanName(activePlanName);

            if (planData) {
                renderApp(planData);
            } else {
                // Si el plan activo guardado ya no existe, carga el primero
                setActivePlanName(allPlans[0].name);
                renderApp(allPlans[0].data);
            }
        } else {
            try {
                const response = await fetch(DEFAULT_PLAN_PATH);
                if (!response.ok) throw new Error('Network response was not ok');
                const defaultPlanData = await response.json();
                
                const defaultPlan = { name: DEFAULT_PLAN_NAME, data: defaultPlanData };
                allPlans.push(defaultPlan);
                
                setAllPlans(allPlans);
                setActivePlanName(DEFAULT_PLAN_NAME);

                savePlansToStorage();
                saveActivePlanName();
                renderApp(defaultPlanData);

            } catch (error) {
                console.error('Failed to fetch default plan:', error);
                showInitialUploadScreen();
            }
        }
        
        setupEventListeners();
        initTools();
    };

    initApp();
});