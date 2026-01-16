import {ConcentricLayout, EdgeOptions, ExtensionCategory, ForceAtlas2Layout, Graph, GraphData, IEvent, NodeOptions, register} from '@antv/g6';
import {EdgeConfig, NodeConfig} from "@antv/algorithm/es/types";
import {IEmpleado, IEmpleadoRelaciones} from "@/lib/definitions/Empleado";
import {BACKGROUND_COLOR_GROUP, COLOR_RELACIONES, COLORS_NODES} from "@/app/ui/grafo_quejas/controller/types";
import {iconToBase64} from "@/lib/utils";
import {CircleWithImage} from "@/app/ui/grafo_quejas/controller/EmpleadoNode";

register(ExtensionCategory.NODE, 'dual-label-node', CircleWithImage);

export class G6Controller {
    private graph: Graph;
    private hasCombos = true;
    private onClickNode: (evt: IEvent) => void = (evt: IEvent) => {
    }
    private onClickArco: (evt: IEvent) => void = (evt: IEvent) => {
    }

    private graphOptions(container: HTMLElement) {

        const layoutComboForce = (this.hasCombos)?
                {
                    type: 'combo-combined',
                    innerLayout: new ConcentricLayout({
                        preventOverlap: true,
                        sortBy: 'degree',
                        center: [0, 0],
                        radius: 100,
                        clockwise: true,
                        nodeSpacing: 1000
                    }),
                    outerLayout: new ForceAtlas2Layout({
                        preventOverlap: true,
                        kr: 300,
                        kg: 0.1,
                        ks: 0.1,
                        mode: "linlog",
                        center: [0, 0],
                    }),
                    spacing: 100,
                    comboPadding: 500
                }
                :
                {
                    type: 'force',
                    preventOverlap: true,
                    center: [0, 0],
                    nodeSpacing: 100,
                    linkDistance: 20,
                    gravity: 0.1,
                };


        return {
            container: container,
            width: container.clientWidth,
            height: container.clientHeight,
            autoResize: true,
            layout: layoutComboForce,
            behaviors: [
                "drag-canvas",
                "zoom-canvas",
                "drag-element",
                "brush-select",
                "click-select",
                {
                    type: 'tooltip',
                    formatText: (model) => {
                        return `<strong>${model.data.title}</strong><br>${model.data.subtitle}`;
                    },
                    offset: 10,
                    itemTypes: ['node'],
                }

            ],
            nodes: {
                type: 'dual-label-node'
            },
            edges: {},
            combos: {
                type: 'circle',
                style: {
                    fillOpacity: 0.3,
                    strokeOpacity: 0.8,
                    lineWidth: 2,
                    labelPlacement: 'top',
                    labelFontSize: 16,
                    labelFontWeight: 600,
                }
            },
            animation: true
        }

    }


    constructor(private container: HTMLElement, data: IEmpleado[]) {

        const equiposSet = new Set<string>(data.flatMap(empleado => empleado.equipos));
        if (equiposSet.size <= 1) this.hasCombos = false;

        const options = this.graphOptions(container);

        this.graph = new Graph({
            ...options,
            data: this.configData(data)
        });

        this.graph.on('node:click', this.getOnNodeClickListener)
        this.graph.on('edge:click', this.onClickArco);

        this.graph.render().then(() => {

        });
    }

    public destroy() {
        this.graph?.destroy();
    }

    public getOnNodeClickListener(): (evt: IEvent) => void {
        return this.onClickNode
    }

    public setOnNodeClickListener(onNodeClick: (evt: IEvent) => void) {
        this.graph.off('node:click', this.getOnNodeClickListener());
        this.onClickNode = onNodeClick;
        this.graph.on('node:click', this.getOnNodeClickListener());
    }

    public getOnClickArcoListener(): (evt: IEvent) => void {
        return this.onClickArco;
    }

    public setOnClickArcoListener(onClickArco: (evt: IEvent) => void) {
        this.graph.off('edge:click', this.getOnClickArcoListener());
        this.onClickArco = onClickArco;
        this.graph.on('edge:click', this.getOnClickArcoListener());
    }

    public getEmpleados(): IEmpleado[] {
        return this.graph.getData().nodes
            .map(node => (node?.data as unknown as IEmpleado));
    }

    public retrieveData(idEmpleado: string): IEmpleado | undefined {
        const d = this.graph.getData().nodes.find(node => node.id === idEmpleado) as NodeConfig;
        if (d && d.data){
            return d.data as IEmpleado;
        }
        return undefined;
    }

    public setData(data: GraphData) {
        this.graph.setData(data)
    }

    public configData(empleados: IEmpleado[]): GraphData {

        const nodes: (NodeOptions | NodeConfig)[] = []
        const edges: (EdgeOptions | EdgeConfig)[] = []
        const combos: (NodeOptions | NodeConfig)[] = []

        const empleadosSet = new Set<string>(empleados.map(empleado => empleado.id))

        const departamentos: Set<string> = new Set<string>();

        for (const empleado of empleados) {
            departamentos.add(empleado.departamento);

            nodes.push(this.getNodeConfig(empleado)); // Add node for the employee

            // Add edges for each relationship of the employee
            edges.push(
                ...empleado.relaciones
                    .filter(relacion => empleadosSet.has(relacion.id_empleado)) // Filter valid relationships
                    .map((relacion) =>
                        this.getEdgeConfig(empleado, relacion)
                    )
            )
        }

        let backgroundColors = [...BACKGROUND_COLOR_GROUP]; // Copy to avoid mutation

        console.log(departamentos)
        // Create combos for each department
        departamentos.forEach(departamento => {
            // generate a random number between 0 and BACKGROUND_COLORS.length
            const randomIndex = Math.floor(Math.random() * backgroundColors.length);
            const color = backgroundColors[randomIndex];

            // eliminate the color from the array to avoid repetition
            BACKGROUND_COLOR_GROUP.splice(randomIndex, 1);

            if (BACKGROUND_COLOR_GROUP.length === 0)
                backgroundColors = BACKGROUND_COLOR_GROUP; // Reset if all colors are used

            const comboConfig = this.getComboConfig(departamento, color);
            combos.push(comboConfig);
        })



        return {nodes, edges, combos}
    }

    private getNodeConfig(empleado: IEmpleado): NodeConfig | NodeOptions {
        return {
            type: 'dual-label-node',
            id: empleado.id,
            style: {
                labelText: `${empleado.nombre} ${empleado.apellido}`,
                subtitle: `${empleado.rol}`,
                icon: iconToBase64(
                    (
                        COLORS_NODES[empleado.rol.toLowerCase() as keyof typeof COLORS_NODES] ||
                        COLORS_NODES["Desconocido" as keyof typeof COLORS_NODES]
                    ).icon
                ),
                fill: (
                    COLORS_NODES[empleado.rol.toLowerCase() as keyof typeof COLORS_NODES] ||
                    {color : "#b1b1b1"} // Default color if role not found
                ).color,
                labelFill: '#222',
                labelFontSize: 14,
                labelFontWeight: 500,
            },
            combo: empleado.departamento,
            animation: {
                duration: 500,
                easing: 'easeCubic',
            },
            data: {
                ...empleado
            }
        };
    }

    private getEdgeConfig(empleado: IEmpleado, relacion: IEmpleadoRelaciones): EdgeOptions | EdgeConfig {
        const r = relacion.tipo_relacion.split(":")[0]
            .split(" ")[0]
            .split("_")[0]
            .toLowerCase().trim()

        return {
            type: "cubic-horizontal",
            source: empleado.id,
            target: relacion.id_empleado,
            style: {
                stroke: COLOR_RELACIONES[r as keyof typeof COLOR_RELACIONES]?.color || '#b1b1b1', // Default color if relation type not found,
                lineWidth: 2,
                endArrow: true
            },
            data: {
                source: empleado.id,
                target: relacion.id_empleado,
            }

        };
    }

    private getComboConfig(departamento: string, color: string): NodeConfig | NodeOptions {
        return {
            type: 'circle',
            id: departamento,
            style: {
                fill: color,
                fillOpacity: 0.3,
                stroke: color,
                lineWidth: 2,
                labelText: departamento,
                labelFill: color,
                labelFontSize: 16,
                labelFontWeight: 600,
                labelPlacement: 'top',
            }
        }
    }


}
