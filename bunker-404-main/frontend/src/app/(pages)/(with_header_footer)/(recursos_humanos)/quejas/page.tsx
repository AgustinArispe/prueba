
import {ListaQuejas} from "@/app/ui/quejas/lista_quejas";
import { getQuejas } from "@/lib/actions/quejas/get/get_quejas_actions";

export default async function QuejasPage(props:{
    searchParams?: Promise<{
        query: string;
        tipo: string;
    }>;
}) {
    // Estado para los filtros
    const searchParams = await props.searchParams;
    const searchTerm = searchParams?.query;
    const tipoFiltro = searchParams?.tipo ;

    const quejasFiltradas = await getQuejas(searchTerm, tipoFiltro);

    return <ListaQuejas quejas={quejasFiltradas} />

}
