import React from "react"
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs"
import {Badge} from "@/components/ui/badge"
import {PanoramaGeneral} from "@/app/ui/clima_laboral/panorama_general_tab/panorama_general";
import {AnalisisPorEquipos} from "@/app/ui/clima_laboral/analisis_por_equipos_tab/analisis_por_equipos";

export default function ClimaLaboral() {

    return (
        <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Clima Laboral</h1>
                <Badge variant="outline" className="px-3 py-1">
                    Actualizado: {new Date().toLocaleDateString()}
                </Badge>
            </div>

            <Tabs defaultValue="panorama" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="panorama">Panorama General</TabsTrigger>
                    <TabsTrigger value="equipos">Análisis por Equipos</TabsTrigger>
                </TabsList>

                <TabsContent value="panorama" className="space-y-6 mt-6">
                    <PanoramaGeneral/>
                </TabsContent>
                <TabsContent value="equipos" className="space-y-6 mt-6">
                    <AnalisisPorEquipos />
                </TabsContent>
            </Tabs>
        </div>
    )
}