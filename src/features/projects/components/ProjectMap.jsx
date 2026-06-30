import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const blueIcon = L.divIcon({
    className: "",
    html: `<div style="
        width:30px;height:30px;border-radius:50% 50% 50% 0;
        background:#3b82f6;border:3px solid #fff;
        box-shadow:0 2px 8px rgba(0,0,0,.35);
        transform:rotate(-45deg);
    "></div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -32],
});

export default function ProjectMap({ lat, lng, label, dark }) {
    const tileUrl = dark
        ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
    const tileAttrib = dark
        ? '&copy; <a href="https://carto.com/">CARTO</a>'
        : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
    return (
        <div className="w-full h-48 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 mt-3">
            <MapContainer
                center={[lat, lng]}
                zoom={15}
                scrollWheelZoom={false}
                style={{ width: "100%", height: "100%" }}
            >
                <TileLayer url={tileUrl} attribution={tileAttrib} />
                <Marker position={[lat, lng]} icon={blueIcon}>
                    <Popup>
                        <div style={{ fontSize: 12, fontWeight: 600, maxWidth: 180 }}>
                            <div style={{ color: "#3b82f6", marginBottom: 2 }}>Địa điểm dự án</div>
                            {label}
                        </div>
                    </Popup>
                </Marker>
            </MapContainer>
        </div>
    );
}