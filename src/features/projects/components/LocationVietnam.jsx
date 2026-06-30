import { useState, useEffect, useRef, useCallback } from "react";
import { FormField, FormInput } from "./FormFields";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faLocationCrosshairs,
    faSpinner,
    faMap,
    faXmark,
    faCircleCheck,
    faTriangleExclamation,
} from "@fortawesome/free-solid-svg-icons";

let _leafletState = "idle";
const _leafletQueue = [];

function loadLeaflet(cb) {
    if (_leafletState === "ready") return cb();
    _leafletQueue.push(cb);
    if (_leafletState === "loading") return;
    _leafletState = "loading";

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => {
        _leafletState = "ready";
        _leafletQueue.forEach((fn) => fn());
        _leafletQueue.length = 0;
    };
    document.head.appendChild(script);
}

async function geocodeAddress({ address, district, city }) {
    const q = [address, district, city].filter(Boolean).join(", ");
    if (!q.trim()) throw new Error("Vui lòng nhập ít nhất địa chỉ hoặc chọn tỉnh/thành");
    const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(q)}`,
        { headers: { "Accept-Language": "vi" } }
    );
    const data = await res.json();
    if (!data.length) throw new Error(`Không tìm thấy toạ độ cho "${q}"`);
    return {
        lat: parseFloat(parseFloat(data[0].lat).toFixed(6)),
        lng: parseFloat(parseFloat(data[0].lon).toFixed(6)),
    };
}

function MapPicker({ lat, lng, onPick }) {
    const divRef      = useRef(null);
    const mapRef      = useRef(null);
    const markerRef   = useRef(null);

    const centerLat = lat || 16.047079;
    const centerLng = lng || 108.206230;

    useEffect(() => {
        loadLeaflet(() => {
            if (!divRef.current || mapRef.current) return;
            const L = window.L;

            const map = L.map(divRef.current).setView([centerLat, centerLng], 13);
            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
                attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>',
                maxZoom: 19,
            }).addTo(map);

            const pinIcon = L.divIcon({
                className: "",
                html: `<div style="
                    width:28px;height:28px;
                    background:#4f46e5;
                    border:3px solid #fff;
                    border-radius:50% 50% 50% 0;
                    transform:rotate(-45deg);
                    box-shadow:0 2px 10px rgba(79,70,229,.5);
                    cursor:grab;
                "></div>`,
                iconSize: [28, 28],
                iconAnchor: [14, 28],
                popupAnchor: [0, -30],
            });

            const marker = L.marker([centerLat, centerLng], {
                draggable: true,
                icon: pinIcon,
            }).addTo(map);

            marker.on("dragend", (e) => {
                const p = e.target.getLatLng();
                onPick(parseFloat(p.lat.toFixed(6)), parseFloat(p.lng.toFixed(6)));
            });

            map.on("click", (e) => {
                marker.setLatLng(e.latlng);
                onPick(
                    parseFloat(e.latlng.lat.toFixed(6)),
                    parseFloat(e.latlng.lng.toFixed(6))
                );
            });

            mapRef.current    = map;
            markerRef.current = marker;

            setTimeout(() => map.invalidateSize(), 50);
        });

        return () => {
            if (mapRef.current) { mapRef.current.remove(); mapRef.current = null; }
        };
    }, []);

    useEffect(() => {
        if (!mapRef.current || !markerRef.current || !lat || !lng) return;
        markerRef.current.setLatLng([lat, lng]);
        mapRef.current.setView([lat, lng], Math.max(mapRef.current.getZoom(), 14));
    }, [lat, lng]);

    return (
        <div
            ref={divRef}
            className="w-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700"
            style={{ height: 300, zIndex: 0 }}
        />
    );
}

export function LocationVietnam({ values, onChange }) {
    const [provinces, setProvinces]               = useState([]);
    const [districts, setDistricts]               = useState([]);
    const [loadingProvinces, setLoadingProvinces] = useState(false);
    const [loadingDistricts, setLoadingDistricts] = useState(false);
    const [geocoding, setGeocoding]               = useState(false);
    const [geocodeStatus, setGeocodeStatus]       = useState(null); // { ok, text }
    const [showMap, setShowMap]                   = useState(false);

    // Load tỉnh
    useEffect(() => {
        setLoadingProvinces(true);
        fetch("https://provinces.open-api.vn/api/p/")
            .then((r) => r.json())
            .then(setProvinces)
            .catch(() => setProvinces([]))
            .finally(() => setLoadingProvinces(false));
    }, []);

    // Load huyện
    useEffect(() => {
        if (!values?.provinceCode) { setDistricts([]); return; }
        setLoadingDistricts(true);
        fetch(`https://provinces.open-api.vn/api/p/${values.provinceCode}?depth=2`)
            .then((r) => r.json())
            .then((d) => setDistricts(d.districts ?? []))
            .catch(() => setDistricts([]))
            .finally(() => setLoadingDistricts(false));
    }, [values?.provinceCode]);

    const handleProvinceChange = (e) => {
        const code = e.target.value;
        const name = provinces.find((p) => String(p.code) === code)?.name ?? "";
        onChange("location.provinceCode", code);
        onChange("location.city", name);
        onChange("location.districtCode", "");
        onChange("location.district", "");
        setGeocodeStatus(null);
    };

    const handleDistrictChange = (e) => {
        const code = e.target.value;
        const name = districts.find((d) => String(d.code) === code)?.name ?? "";
        onChange("location.districtCode", code);
        onChange("location.district", name);
        setGeocodeStatus(null);
    };

    const handleGeocode = useCallback(async () => {
        setGeocoding(true);
        setGeocodeStatus(null);
        try {
            const { lat, lng } = await geocodeAddress({
                address:  values?.address,
                district: values?.district,
                city:     values?.city,
            });
            onChange("location.coordinates.lat", String(lat));
            onChange("location.coordinates.lng", String(lng));
            setGeocodeStatus({ ok: true, text: `Toạ độ: ${lat}, ${lng}` });
            setShowMap(true);
        } catch (err) {
            setGeocodeStatus({ ok: false, text: err.message });
        } finally {
            setGeocoding(false);
        }
    }, [values, onChange]);

    const handleMapPick = useCallback((lat, lng) => {
        onChange("location.coordinates.lat", String(lat));
        onChange("location.coordinates.lng", String(lng));
        setGeocodeStatus({ ok: true, text: `Đã chọn: ${lat}, ${lng}` });
    }, [onChange]);

    const lat = parseFloat(values?.coordinates?.lat) || null;
    const lng = parseFloat(values?.coordinates?.lng) || null;
    const hasCoords = !!(lat && lng);
    const canGeocode = !!(values?.address || values?.city);

    const selectCls = `
        w-full px-3 py-2 rounded-lg text-sm
        border border-slate-200 dark:border-slate-700
        bg-white dark:bg-slate-800
        text-slate-900 dark:text-slate-100
        focus:outline-none focus:ring-2 focus:ring-indigo-500/40
        disabled:opacity-50 disabled:cursor-not-allowed
        transition-colors
    `;

    return (
        <div className="flex flex-col gap-4">

            <div className="grid grid-cols-2 gap-4">
                <FormField label="Địa chỉ" className="col-span-2">
                    <FormInput
                        name="location.address"
                        value={values?.address ?? ""}
                        onChange={(name, value) => { onChange(name, value); setGeocodeStatus(null); }}
                        placeholder="Số nhà, tên đường…"
                    />
                </FormField>

                <FormField label="Tỉnh / Thành phố">
                    <select
                        className={selectCls}
                        value={values?.provinceCode ?? ""}
                        onChange={handleProvinceChange}
                        disabled={loadingProvinces}
                    >
                        <option value="">
                            {loadingProvinces ? "Đang tải…" : "-- Chọn tỉnh/thành --"}
                        </option>
                        {provinces.map((p) => (
                            <option key={p.code} value={String(p.code)}>{p.name}</option>
                        ))}
                    </select>
                </FormField>

                <FormField label="Quận / Huyện">
                    <select
                        className={selectCls}
                        value={values?.districtCode ?? ""}
                        onChange={handleDistrictChange}
                        disabled={!values?.provinceCode || loadingDistricts}
                    >
                        <option value="">
                            {loadingDistricts
                                ? "Đang tải…"
                                : !values?.provinceCode
                                ? "Chọn tỉnh trước"
                                : "-- Chọn quận/huyện --"}
                        </option>
                        {districts.map((d) => (
                            <option key={d.code} value={String(d.code)}>{d.name}</option>
                        ))}
                    </select>
                </FormField>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">

                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3
                    bg-slate-50 dark:bg-slate-800/60
                    border-b border-slate-200 dark:border-slate-700">

                    <div className="flex items-center gap-2">
                        <FontAwesomeIcon icon={faLocationCrosshairs} className="text-indigo-500" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                            Toạ độ GPS
                        </span>
                        {hasCoords && (
                            <span className="text-xs px-2 py-0.5 rounded-full font-mono
                                bg-emerald-100 dark:bg-emerald-900/30
                                text-emerald-700 dark:text-emerald-300">
                                {lat.toFixed(5)}, {lng.toFixed(5)}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handleGeocode}
                            disabled={geocoding || !canGeocode}
                            title={!canGeocode ? "Nhập địa chỉ hoặc chọn tỉnh/thành trước" : ""}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                                bg-indigo-600 hover:bg-indigo-500 text-white
                                disabled:opacity-50 disabled:cursor-not-allowed
                                transition-colors"
                        >
                            <FontAwesomeIcon
                                icon={geocoding ? faSpinner : faLocationCrosshairs}
                                spin={geocoding}
                            />
                            {geocoding ? "Đang tìm…" : "Tự động từ địa chỉ"}
                        </button>

                        <button
                            type="button"
                            onClick={() => setShowMap((v) => !v)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
                                border transition-colors
                                ${showMap
                                    ? "bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200"
                                    : "border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                                }`}
                        >
                            <FontAwesomeIcon icon={showMap ? faXmark : faMap} />
                            {showMap ? "Ẩn bản đồ" : "Chọn trên bản đồ"}
                        </button>
                    </div>
                </div>

                {geocodeStatus && (
                    <div className={`flex items-center gap-2 px-4 py-2 text-xs font-medium
                        ${geocodeStatus.ok
                            ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400"
                            : "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400"
                        }`}>
                        <FontAwesomeIcon
                            icon={geocodeStatus.ok ? faCircleCheck : faTriangleExclamation}
                        />
                        {geocodeStatus.text}
                    </div>
                )}

                <div className="grid grid-cols-2 gap-4 p-4">
                    <FormField label="Vĩ độ (lat)">
                        <FormInput
                            name="location.coordinates.lat"
                            value={values?.coordinates?.lat ?? ""}
                            type="number"
                            step="any"
                            onChange={(name, value) => { onChange(name, value); setGeocodeStatus(null); }}
                            placeholder="VD: 10.776530"
                        />
                    </FormField>
                    <FormField label="Kinh độ (lng)">
                        <FormInput
                            name="location.coordinates.lng"
                            value={values?.coordinates?.lng ?? ""}
                            type="number"
                            step="any"
                            onChange={(name, value) => { onChange(name, value); setGeocodeStatus(null); }}
                            placeholder="VD: 106.700981"
                        />
                    </FormField>
                </div>

                {showMap && (
                    <div className="px-4 pb-4 flex flex-col gap-2">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-medium text-slate-600 dark:text-slate-300">Click</span> vào bản đồ
                            hoặc <span className="font-medium text-slate-600 dark:text-slate-300">kéo marker</span> để
                            chọn vị trí chính xác
                        </p>
                        <MapPicker lat={lat} lng={lng} onPick={handleMapPick} />
                    </div>
                )}
            </div>
        </div>
    );
}