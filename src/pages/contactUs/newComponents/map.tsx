import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L, { type LatLngExpression } from 'leaflet';

// Define the marker type
interface MapMarker {
    position: LatLngExpression;
    popup?: string | React.ReactNode;
}

// Define the props type
interface MapProps {
    center?: LatLngExpression;
    zoom?: number;
    markers?: MapMarker[];
}

const fixLeafletIcons = (): void => {
    // Fix for default marker icons in Leaflet with webpack/vite
    delete (L.Icon.Default.prototype as { _getIconUrl?: () => string })._getIconUrl;

    L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
    });
};

const Map: React.FC<MapProps> = ({
    center = [51.505, -0.09] as LatLngExpression,
    zoom = 13,
    markers = [],
}) => {
    useEffect(() => {
        fixLeafletIcons();
    }, []);

    return (
        <MapContainer
            center={center}
            zoom={zoom}
            scrollWheelZoom={false}
            doubleClickZoom={false}
            touchZoom={false}
            dragging={false}
            zoomControl={false}
            style={{ height: '410px', width: '100%', borderRadius: '16px' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {markers.map((marker, index) => (
                <Marker key={index} position={marker.position}>
                    {marker.popup && <Popup>{marker.popup}</Popup>}
                </Marker>
            ))}
        </MapContainer>
    );
};

export default Map;