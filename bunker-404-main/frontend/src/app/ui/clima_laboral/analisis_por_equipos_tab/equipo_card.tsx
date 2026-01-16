"use client"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {TrendingDown, TrendingUp, Users} from "lucide-react";
import React from "react";

export interface EstadisticasPorEquipoCard {
    id: string;
    nombre: string;
    temperatura: number;
    tendencia: "up" | "down";
}

export const EquipoCard = ({ equipo }: {equipo : EstadisticasPorEquipoCard}) => {
    return <React.Fragment>
        <Card key={equipo.id}>
            <CardHeader className="pb-2">
                <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">{equipo.nombre}</CardTitle>
                    <Badge variant={equipo.temperatura > 75 ? "success" : "destructive"}>{equipo.temperatura}%</Badge>
                </div>
                <CardDescription>
                    <div className="flex items-center">
                        {equipo.tendencia === "up" ? (
                            <TrendingUp className="h-4 w-4 text-green-500 mr-1"/>
                        ) : (
                            <TrendingDown className="h-4 w-4 text-red-500 mr-1"/>
                        )}
                        <span>{equipo.tendencia === "up" ? "Mejorando" : "Deteriorando"}</span>
                    </div>
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center">
                            <Users className="h-5 w-5 mr-2 text-muted-foreground"/>
                            <span>Miembros</span>
                        </div>
                        <span className="font-medium">8</span>
                    </div>
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                            <span>Satisfacción</span>
                            <span>{equipo.temperatura}%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                            <div
                                className={`h-2 rounded-full ${equipo.temperatura > 75 ? "bg-green-500" : "bg-amber-500"}`}
                                style={{width: `${equipo.temperatura}%`}}
                            />
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                        <Badge variant="outline">2 conflictos activos</Badge>
                        <Badge variant="outline">5 quejas este mes</Badge>
                    </div>
                </div>
            </CardContent>
        </Card>
    </React.Fragment>
}