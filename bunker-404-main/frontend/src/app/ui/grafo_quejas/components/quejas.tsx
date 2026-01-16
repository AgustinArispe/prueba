import {IQueja} from "@/lib/definitions/Queja";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {AlertTriangle} from "lucide-react";
import {Badge} from "@/components/ui/badge";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";
import {useEffect, useState} from "react";
import {getQuejasBetweenActions} from "@/lib/actions/quejas/get/[id_empleado_1]/[id_empleado_2]/get_quejas_between_actions";

export const QuejasCard = ({idEmpleado1, idEmpleado2}: { idEmpleado1: string, idEmpleado2:string }) => {

    const [quejas, setQuejas] = useState<IQueja[] | undefined>(undefined);

    useEffect(() => {
        (async ()=>{
            const fetchQuejas = await getQuejasBetweenActions(idEmpleado1, idEmpleado2);
            setQuejas(fetchQuejas);
        })()
    }, [idEmpleado1, idEmpleado2]);

    if (!quejas) {
        return <div className="text-center py-8 text-muted-foreground">
            <AlertTriangle className="h-12 w-12 mx-auto mb-2 opacity-50"/>
            <p>Cargando quejas...</p>
        </div>
    }


    return <Card>
        <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
                <AlertTriangle className="h-5 w-5"/>
                Quejas Asociadas
                <Badge variant="secondary">{quejas.length}</Badge>
            </CardTitle>
        </CardHeader>
        <CardContent>
            {quejas.length > 0 ? (
                <Accordion type="single" collapsible className="w-full">
                    {quejas.map((queja, index) => (
                        <AccordionItem key={queja.id || index} value={`queja-${index}`}>
                            <AccordionTrigger className="text-left">
                                <div className="flex items-center justify-between w-full mr-4">
                                    <div className="flex items-center gap-2">
                                        <Badge variant="outline">{queja.tipo}</Badge>
                                        <span className="text-sm">{new Date(queja.fecha_creacion).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-3 pt-2">
                                    <div>
                                        <span className="font-medium text-sm">Descripción:</span>
                                        <p className="text-sm text-muted-foreground mt-1">{queja.texto}</p>
                                    </div>

                                    {queja.emociones.length > 0 && (
                                        <div>
                                            <span className="font-medium text-sm">Emociones detectadas:</span>
                                            <div className="flex flex-wrap gap-1 mt-1">
                                                {queja.emociones.map((emocion, idx) => (
                                                    <Badge key={idx} variant="secondary" className="text-xs">
                                                        {emocion}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {queja.conflictos.length > 0 && (
                                        <div>
                                            <span className="font-medium text-sm">Conflictos identificados:</span>
                                            <div className="flex flex-wrap gap-1 mt-1">
                                                {queja.conflictos.map((conflicto, idx) => (
                                                    <Badge key={idx} variant="destructive" className="text-xs">
                                                        {conflicto}
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            ) : (
                <div className="text-center py-8 text-muted-foreground">
                    <AlertTriangle className="h-12 w-12 mx-auto mb-2 opacity-50"/>
                    <p>No hay quejas registradas para esta relación</p>
                </div>
            )}
        </CardContent>
    </Card>
}