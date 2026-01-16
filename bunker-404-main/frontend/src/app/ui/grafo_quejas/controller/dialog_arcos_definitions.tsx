// Función para obtener color según tipo de relación
export const getRelationColor = (tipo: string) => {
    const colors = {
        buena: "#10b981",
        profesional: "#3b82f6",
        colaborativa: "#8b5cf6",
        mentoring: "#f59e0b",
        tensa: "#ef4444",
        conflictiva: "#dc2626",
        hostil: "#991b1b",
    }
    return colors[tipo.toLowerCase() as keyof typeof colors] || "#6b7280"
}

// Función para obtener color según intensidad de emoción
export const getEmotionIntensityColor = (intensidad: number) => {
    if (intensidad >= 8) return "#dc2626"
    if (intensidad >= 6) return "#f59e0b"
    if (intensidad >= 4) return "#3b82f6"
    return "#10b981"
}
