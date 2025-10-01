export const PLANS_DB_KEY = 'gemaFitAppPlans';
export const ACTIVE_PLAN_NAME_KEY = 'gemaFitActivePlanName';
export const DEFAULT_PLAN_NAME = "Plan por Defecto";
export const DEFAULT_PLAN_PATH = './data/default_plan.json';

let allPlans = [];
let activePlanName = null;

export const setAllPlans = (plans) => {
    allPlans = plans;
};

export const getAllPlans = () => {
    return allPlans;
};

export const setActivePlanName = (name) => {
    activePlanName = name;
};

export const getActivePlanName = () => {
    return activePlanName;
};

export const getPlansFromStorage = () => {
    try {
        const plans = localStorage.getItem(PLANS_DB_KEY);
        return plans ? JSON.parse(plans) : [];
    } catch (e) {
        console.error("Error parsing plans from localStorage", e);
        return [];
    }
};

export const savePlansToStorage = () => {
    localStorage.setItem(PLANS_DB_KEY, JSON.stringify(allPlans));
};

export const saveActivePlanName = () => {
    localStorage.setItem(ACTIVE_PLAN_NAME_KEY, activePlanName);
};

export const getPlanByName = (name) => {
    return allPlans.find(p => p.name === name);
};

export const addPlan = (plan) => {
    allPlans.push(plan);
};

export const deletePlan = (planName) => {
    allPlans = allPlans.filter(p => p.name !== planName);
};
