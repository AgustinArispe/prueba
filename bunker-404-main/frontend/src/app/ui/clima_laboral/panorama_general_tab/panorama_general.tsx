"use client";
import React from "react";
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {AlertCircle, TrendingUp} from "lucide-react";
import {BarChart, LineChart} from "@/components/ui/charts";

export const PanoramaGeneral = () => {
    const emocionesGenerales = [
        {emocion: "Satisfacción", porcentaje: 45},
        {emocion: "Estrés", porcentaje: 25},
        {emocion: "Motivación", porcentaje: 20},
        {emocion: "Frustración", porcentaje: 10},
    ]

    const datosHistoricos = [
        {mes: "Ene", satisfaccion: 70, estres: 20, motivacion: 65},
        {mes: "Feb", satisfaccion: 65, estres: 25, motivacion: 60},
        {mes: "Mar", satisfaccion: 60, estres: 30, motivacion: 55},
        {mes: "Abr", satisfaccion: 65, estres: 35, motivacion: 50},
        {mes: "May", satisfaccion: 70, estres: 30, motivacion: 55},
        {mes: "Jun", satisfaccion: 75, estres: 25, motivacion: 60},
    ]

    return <React.Fragment>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Temperatura General</CardTitle>
                    <CardDescription>Promedio de satisfacción laboral</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-center h-40">
                        <div className="text-center">
                            <div className="text-5xl font-bold text-blue-600">78%</div>
                            <div className="flex items-center justify-center mt-2">
                                <TrendingUp className="h-5 w-5 text-green-500 mr-1"/>
                                <span className="text-green-500 text-sm">+3% vs mes anterior</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Emociones Detectadas</CardTitle>
                    <CardDescription>Distribución general</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="h-40">
                        <BarChart
                            data={emocionesGenerales.map((item) => ({
                                name: item.emocion,
                                total: item.porcentaje,
                            }))}
                        />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Alertas Activas</CardTitle>
                    <CardDescription>Situaciones que requieren atención</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="flex items-start">
                            <AlertCircle className="h-5 w-5 text-red-500 mr-2 mt-0.5"/>
                            <div>
                                <p className="font-medium">Conflicto en Equipo UX</p>
                                <p className="text-sm text-muted-foreground">3 quejas en la última semana</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <AlertCircle className="h-5 w-5 text-amber-500 mr-2 mt-0.5"/>
                            <div>
                                <p className="font-medium">Aumento de estrés en Backend</p>
                                <p className="text-sm text-muted-foreground">Incremento del 15% este mes</p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>Evolución del Clima Laboral</CardTitle>
                <CardDescription>Tendencias de los últimos 6 meses</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="h-80">
                    <LineChart
                        data={datosHistoricos}
                        categories={["satisfaccion", "estres", "motivacion"]}
                        index="mes"
                        colors={["#4f46e5", "#ef4444", "#10b981"]}
                        valueFormatter={(value) => `${value}%`}
                        yAxisWidth={40}
                    />
                </div>
            </CardContent>
        </Card>
    </React.Fragment>
}