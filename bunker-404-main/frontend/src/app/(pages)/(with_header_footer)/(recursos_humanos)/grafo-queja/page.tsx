import {GrafoQueja} from "@/app/ui/grafo_quejas/grafo_queja";
import {getEmpleadosRelaciones} from "@/lib/actions/grafo/get/get_empleados_relaciones_actions";

const GrafoQuejaPage = async () => {

    const empleados = await getEmpleadosRelaciones();

    return <GrafoQueja empleadosData={empleados}/>
}

export default GrafoQuejaPage;