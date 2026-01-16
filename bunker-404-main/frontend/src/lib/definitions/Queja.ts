export interface IQueja {
    id: string;
    remitente: string;
    destinatario: string;
    texto: string;
    tipo: string;
    emociones: string[];
    nombres_mencionados: string[];
    conflictos: string[];
    fecha_creacion: string;
}

export interface QuejaWithEmisorReceptor extends Omit<IQueja, 'remitente' | 'destinatario'> {
    remitente: {
        id: string;
        nombre: string;
        apellido: string;
        email: string;
    };
    destinatario: {
        id: string;
        nombre: string;
        apellido: string;
        email: string;
    };
}