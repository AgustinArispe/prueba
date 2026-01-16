import React, {Suspense} from "react";
import {EstadisticasPorEquipoGraficoBarras, GraficoBarrasEquipos} from "@/app/ui/clima_laboral/analisis_por_equipos_tab/grafico_barras_equipos";
import {EquipoCard, EstadisticasPorEquipoCard} from "@/app/ui/clima_laboral/analisis_por_equipos_tab/equipo_card";

export const AnalisisPorEquipos = () => {
    return <React.Fragment>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Suspense fallback={<div>Cargando equipos...</div>}>
                <AnalisisPorEquiposCardSuspense />
            </Suspense>
        </div>

        <Suspense fallback={<div>Cargando equipos...</div>}>
            <AnalisisPorEquiposBarSuspense />
        </Suspense>

    </React.Fragment>
}

const AnalisisPorEquiposCardSuspense = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simula una carga de datos
    const equipos:EstadisticasPorEquipoCard[] = [
        {id: "1", nombre: "Equipo Alpha", temperatura: 85, tendencia: "up"},
        {id: "2", nombre: "Equipo UX", temperatura: 72, tendencia: "down"},
        {id: "3", nombre: "Equipo Backend", temperatura: 90, tendencia: "up"},
        {id: "4", nombre: "Equipo QA", temperatura: 65, tendencia: "down"},
    ]

    return <React.Fragment>
        {equipos.map((equipo, index) => (
            <EquipoCard equipo={equipo} key={index}/>
        ))}
    </React.Fragment>
}


const AnalisisPorEquiposBarSuspense = async () => {
    const estadisticasPorEquipo:EstadisticasPorEquipoGraficoBarras[] = [
        {name: "Equipo Alpha", satisfaccion: 85, conflictos: 2, quejas: 3},
        {name: "Equipo UX", satisfaccion: 72, conflictos: 4, quejas: 7},
        {name: "Equipo Backend", satisfaccion: 90, conflictos: 1, quejas: 2},
        {name: "Equipo QA", satisfaccion: 65, conflictos: 3, quejas: 5},
    ]

        return <GraficoBarrasEquipos estadisticasPorEquipo={estadisticasPorEquipo} />
}


