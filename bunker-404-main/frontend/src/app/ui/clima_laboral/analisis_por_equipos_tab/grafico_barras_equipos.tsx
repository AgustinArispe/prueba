"use client"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {BarChart} from "@/components/ui/charts";
import React from "react";


export interface EstadisticasPorEquipoGraficoBarras {
    name: string;
    satisfaccion: number;
    conflictos: number;
    quejas: number;
}

export const GraficoBarrasEquipos = ({estadisticasPorEquipo}: { estadisticasPorEquipo: EstadisticasPorEquipoGraficoBarras[] }) => {

    return <Card>
        <CardHeader>
            <CardTitle>Comparativa de Equipos</CardTitle>
            <CardDescription>Análisis de desempeño emocional/social</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="h-80">
                <BarChart
                    data={estadisticasPorEquipo}
                    stack
                    categories={["satisfaccion", "conflictos", "quejas"]}
                    colors={["#4f46e5", "#f59e0b", "#ef4444"]}
                    valueFormatter={(value) => `${value}`}
                />
            </div>
        </CardContent>
    </Card>
}