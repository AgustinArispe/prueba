"use client";
import {TemaInteraccion} from "@/lib/definitions/TemaInteraccion";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Calendar, Clock, MessageSquare} from "lucide-react";
import {Badge} from "@/components/ui/badge";
import {getEmotionIntensityColor} from "@/app/ui/grafo_quejas/controller/dialog_arcos_definitions";
import {useEffect, useState} from "react";
import {getInteraccionesBetween} from "@/lib/actions/conversaciones/[id_empleado_1]/[id_empleado_2]/get_conversaciones_between";

export const InteraccionesYConclusionesCard = ({idEmpleado1, idEmpleado2}: { idEmpleado1:string, idEmpleado2:string }) => {

    const [interacciones, setInteracciones] = useState<TemaInteraccion[] | undefined>(undefined);

    useEffect(() => {
        (async () => {
            const interaccionesFetch = await getInteraccionesBetween(idEmpleado1, idEmpleado2);
            setInteracciones(interaccionesFetch);
        })();
    }, [idEmpleado1, idEmpleado2]);

    if (!interacciones) {
        return <div className="text-center py-8 text-muted-foreground">
            <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50"/>
            <p>Cargando interacciones...</p>
        </div>
    }

    return <Card>
        <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
                <MessageSquare className="h-5 w-5"/>
                Interacciones y Conclusiones
                <Badge variant="secondary">{interacciones.length}</Badge>
            </CardTitle>
        </CardHeader>
        <CardContent>
            {interacciones.length > 0 ? (
                <div className="space-y-4">
                    {interacciones.map((interaccion, index) => (
                        <Card key={index} className="border-l-4 border-l-blue-500">
                            <CardHeader className="pb-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <Calendar className="h-4 w-4 text-muted-foreground"/>
                                        <span className="text-sm font-medium">
                              {new Date(interaccion.fecha).toLocaleDateString()}
                            </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock className="h-4 w-4 text-muted-foreground"/>
                                        <span className="text-xs text-muted-foreground">
                              Msgs: {interaccion.id_inicio_mensaje} - {interaccion.id_fin_mensaje}
                            </span>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-0">
                                <div className="space-y-3">
                                    <div>
                                        <span className="font-medium text-sm">Resumen de la causa:</span>
                                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                                            {interaccion.resumen_causa}
                                        </p>
                                    </div>

                                    {interaccion.emociones_detectadas.length > 0 && (
                                        <div>
                                            <span className="font-medium text-sm mb-2 block">Emociones detectadas:</span>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                {interaccion.emociones_detectadas.map((emocion, idx) => (
                                                    <div key={idx} className="flex items-center justify-between p-2 bg-muted rounded-lg">
                                                        <div className="flex items-center gap-2">
                                                            <div
                                                                className="w-3 h-3 rounded-full"
                                                                style={{backgroundColor: getEmotionIntensityColor(emocion.intensidad)}}
                                                            />
                                                            <span className="text-sm font-medium">{emocion.emocion}</span>
                                                        </div>
                                                        <div className="flex items-center gap-2">
                                                            <Badge variant="outline" className="text-xs">
                                                                Intensidad: {emocion.intensidad}
                                                            </Badge>
                                                            <Badge variant="outline" className="text-xs">
                                                                Importancia: {emocion.importancia}
                                                            </Badge>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            ) : (
                <div className="text-center py-8 text-muted-foreground">
                    <MessageSquare className="h-12 w-12 mx-auto mb-2 opacity-50"/>
                    <p>No hay interacciones registradas para esta relación</p>
                </div>
            )}
        </CardContent>
    </Card>
}
