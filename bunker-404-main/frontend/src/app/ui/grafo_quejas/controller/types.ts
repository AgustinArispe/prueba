import {Role} from "@/lib/config/permission";
import {IEmpleado} from "@/lib/definitions/Empleado";

export type TRolesStyle = {
    [key in Role | "Desconocido"]: {
        color: string;
        hoverColor: string;
        selectedColor: string;
        size: number;
        icon: string;
    };
};

export type TRelacion =
    | "conflictiva"
    | "neutra"
    | "desconocida"
    | "buena"
    | "mala";

export const EMOCIONES_NEGATIVAS: Set<TRelacion> = new Set([
    "conflictiva",
    "mala",
])

export const EMOCIONES_NEUTRAS: Set<TRelacion> = new Set([
    "neutra",
    "desconocida",
])

export const EMOCIONES_POSITIVAS: Set<TRelacion> = new Set([
    "buena",
]);

export type TRelacionStyle = {
    [key in TRelacion]: {
        color: string;
        hoverColor: string;
        selectedColor: string;
    };
}

export const COLOR_RELACIONES: TRelacionStyle = {
    conflictiva: {
        color: "#e67e22",
        hoverColor: "#d35400",
        selectedColor: "#e67e22",
    },
    neutra: {
        color: "#95a5a6",
        hoverColor: "#7f8c8d",
        selectedColor: "#95a5a6",
    },
    desconocida: {
        color: "#bdc3c7",
        hoverColor: "#7f8c8d",
        selectedColor: "#bdc3c7",
    },
    buena: {
        color: "#2ecc71",
        hoverColor: "#27ae60",
        selectedColor: "#2ecc71",
    },
    mala: {
        color: "#9f1300",
        hoverColor: "#c0392b",
        selectedColor: "#e74c3c",
    }
}

export const BACKGROUND_COLOR_GROUP = [
    '#F8B195', '#F67280', '#C06C84', '#6C5B7B', '#355C7D',
    '#99B898', '#FFB347', '#FFDAC1', '#E6E6FA', '#D5AAFF',
    '#CAF7E3', '#FCE38A', '#F38181', '#EAFFD0', '#C2FFD9',
    '#D6EAF8', '#AED6F1', '#A3E4D7', '#FADBD8', '#F9E79F'
];

export const COLORS_NODES: TRolesStyle = {
    "jefe de rrhh": {
        color: "#9a2265",
        hoverColor: "#b33c7a",
        selectedColor: "#d14f8c",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-check-icon lucide-user-check"><path d="m16 11 2 2 4-4"/><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>`,
    },
    desarrollador: {
        color: "#1f77b4",
        hoverColor: "#3182ce",
        selectedColor: "#6baed6",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-code-icon lucide-code"><path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/></svg>`,
    },
    tester: {
        color: "#ff7f0e",
        hoverColor: "#ff8c00",
        selectedColor: "#ffb74d",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-bug-icon lucide-bug"><path d="m8 2 1.88 1.88"/><path d="M14.12 3.88 16 2"/><path d="M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6"/><path d="M12 20v-9"/><path d="M6.53 9C4.6 8.8 3 7.1 3 5"/><path d="M6 13H2"/><path d="M3 21c0-2.1 1.7-3.9 3.8-4"/><path d="M20.97 5c0 2.1-1.6 3.8-3.5 4"/><path d="M22 13h-4"/><path d="M17.2 17c2.1.1 3.8 1.9 3.8 4"/></svg>`,
    },
    "ux designer": {
        color: "#2ca02c",
        hoverColor: "#3cae3c",
        selectedColor: "#66c266",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-eye-icon lucide-eye"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>`,
    },
    "scrum master": {
        color: "#d62728",
        hoverColor: "#e34f4f",
        selectedColor: "#f08080",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-icon lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    },
    "product owner": {
        color: "#9467bd",
        hoverColor: "#a36ac9",
        selectedColor: "#c39bd3",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clipboard-icon lucide-clipboard"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>`,
    },
    "analista senior de rrhh": {
        color: "#8c564b",
        hoverColor: "#a36f5f",
        selectedColor: "#c19a8c",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-check-icon lucide-user-check"><path d="m16 11 2 2 4-4"/><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>`,
    },
    "analista de rrhh": {
        color: "#e377c2",
        hoverColor: "#f28ec2",
        selectedColor: "#f7b2d1",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-icon lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    },
    "especialista en clima laboral": {
        color: "#7f7f7f",
        hoverColor: "#999999",
        selectedColor: "#b3b3b3",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smile-icon lucide-smile"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/></svg>`,
    },
    "Desconocido": {
        color: "#7f8c8d",
        hoverColor: "#95a5a6",
        selectedColor: "#bdc3c7",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-question-mark-icon lucide-question-mark"><path d="M12 9a3 3 0 1 1-3 3"/><path d="M12 17v1"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/></svg>`,
    },
    dev: {
        color: "#ff6347",
        hoverColor: "#ff7f50",
        selectedColor: "#ff8c69",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-terminal-icon lucide-terminal"><path d="M4 19h16"/><path d="M4 5h16"/><path d="M9 14l3-3-3-3"/><path d="M15 14l3-3-3-3"/></svg>`
    },
    manager: {
        color: "#8a2be2",
        hoverColor: "#9b59b6",
        selectedColor: "#ba55d3",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-briefcase-icon lucide-briefcase"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M6 7V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3"/></svg>`
    },
    leader: {
        color: "#20b2aa",
        hoverColor: "#3cb371",
        selectedColor: "#66cdaa",
        size: 20,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users-icon lucide-users"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-4-4h-2a4 4 0 0 0-4 4v2"/><circle cx="17" cy="7" r="4"/></svg>`
    }
};

export type TStatsGenerales = {
    total: number,
    equipos: Record<string, {
        nombre: string;
        cantidad: number;
    }>
    countFiltered: number,
    countIsolated: number,
    countOnlyOutgoing: number,
    countOnlyIncoming: number,
    countHighConflict: number,
    countHighPositive: number
}

export type StatsPorEmpleado = {
    empleado: IEmpleado;
    relacionesPositivasSalientes: number;
    relacionesNegativasSalientes: number;
    relacionesSalientes: number;
    relacionesEntrantes: number;
    totalRelaciones: number;
    esAislado: boolean;
    soloSalientes: boolean;
    soloEntrantes: boolean;
}
export type TFilterOptions = {
    departments?: string[];
    isolated?: boolean;
    onlyOutgoing?: boolean;
    onlyIncoming?: boolean;
    minPositive?: number;
    maxPositive?: number;
    minNegative?: number;
    maxNegative?: number;
}
