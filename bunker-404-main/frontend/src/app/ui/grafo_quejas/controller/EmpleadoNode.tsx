import {BaseNodeStyleProps, Circle} from "@antv/g6";
import {Group} from "@antv/g-lite";

export class CircleWithImage extends Circle{

    getSubtitleStyle(attributes) {
        return {
            x: 0,
            y: 45, // Placed below the main title
            text: attributes.subtitle || '',
            fontSize: 12,
            fill: '#666',
            textAlign: 'center',
            textBaseline: 'middle',
        };
    }

    getIconStyle(attributes) {
        const iconSize = attributes.iconSize || 20; // Default icon size
        return {
            x: -iconSize/2,
            y: -iconSize/2,
            width: iconSize,
            height: iconSize,
            src: attributes.icon,
        };
    }

    drawIconShape(attributes, container) {
        const iconStyle = this.getIconStyle(attributes);
        this.upsert('icon-image', 'image', iconStyle, container);
    }

    // Draw subtitle
    drawSubtitleShape(attributes, container) {
        const subtitleStyle = this.getSubtitleStyle(attributes);
        this.upsert('subtitle', 'text', subtitleStyle, container);
    }

    render(attributes?: Required<BaseNodeStyleProps>, container?: Group) {
        super.render(attributes, container);

        // 1. Add icon
        this.drawIconShape(attributes, container);

        // 2. Add subtitle
        this.drawSubtitleShape(attributes, container);

    }

}