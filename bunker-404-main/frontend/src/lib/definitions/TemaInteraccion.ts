export interface TemaInteraccion {
    fecha: string
    emociones_detectadas: EmocionDetectada[]
    resumen_causa: string
    id_inicio_mensaje: string
    id_fin_mensaje: string
}

export interface EmocionDetectada {
    id_involucrado: string
    emocion: string
    intensidad: number
    importancia: number
}