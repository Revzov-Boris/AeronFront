import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css';

// Компонент для обновления карты при изменении выбранного самолета
const MapUpdater = ({ selectedAircraft }) => {
    const map = useMap();
    
    useEffect(() => {
        if (selectedAircraft) {
            map.setView([selectedAircraft.latitude, selectedAircraft.longitude], 10);
        }
    }, [selectedAircraft, map]);
    
    return null;
};

// Функция для создания иконки самолета с поворотом
const createAircraftIcon = (trueTrack, isSelected) => {
    // Поворот иконки: trueTrack может быть null, тогда поворот 0 (на север)
    const rotation = trueTrack !== null && trueTrack !== undefined ? trueTrack : 0;
    
    // Создаем SVG иконку самолета
    const aircraftSvg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
            <g transform="rotate(${rotation} 12 12)">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" 
                      fill="${isSelected ? '#FFA500' : '#1E88E5'}" 
                      stroke="white" 
                      stroke-width="1"/>
            </g>
        </svg>
    `;

    // Конвертируем SVG в URL данных
    const svgUrl = 'data:image/svg+xml;base64,' + btoa(aircraftSvg);

    return L.divIcon({
        html: `<img src="${svgUrl}" style="transform: rotate(${rotation}deg); width: 30px; height: 30px;" />`,
        className: `aircraft-marker ${isSelected ? 'selected' : ''}`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -15]
    });
};

// Альтернативный вариант с использованием стандартного Icon (если divIcon не подходит)
const createAircraftIconAlternative = (trueTrack, isSelected) => {
    const rotation = trueTrack !== null && trueTrack !== undefined ? trueTrack : 0;
    
    // Создаем canvas и рисуем самолет
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    
    // Очищаем canvas
    ctx.clearRect(0, 0, 32, 32);
    
    // Сохраняем состояние контекста
    ctx.save();
    
    // Перемещаем начало координат в центр canvas и поворачиваем
    ctx.translate(16, 16);
    ctx.rotate((rotation * Math.PI) / 180);
    
    // Рисуем самолет (треугольник с хвостом)
    ctx.beginPath();
    
    // Основной корпус (треугольник)
    ctx.moveTo(0, -12);  // Нос
    ctx.lineTo(8, 8);    // Правое крыло
    ctx.lineTo(0, 4);    // Хвост правая часть
    ctx.lineTo(-8, 8);   // Левое крыло
    ctx.closePath();
    
    // Заливка и обводка
    ctx.fillStyle = isSelected ? '#FFA500' : '#1E88E5';
    ctx.fill();
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Восстанавливаем состояние контекста
    ctx.restore();
    
    return L.icon({
        iconUrl: canvas.toDataURL(),
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16]
    });
};

const AircraftMap = ({ aircrafts, onAircraftSelect, selectedAircraft }) => {
    const center = [55.7558, 37.6173]; // Центр Москвы

    return (
        <div className="map-container">
            <MapContainer
                center={center}
                zoom={6}
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                />
                
                {aircrafts.map((aircraft) => (
                    <Marker
                        key={`${aircraft.icao24}-${aircraft.lastContact}`}
                        position={[aircraft.latitude, aircraft.longitude]}
                        icon={createAircraftIconAlternative(
                            aircraft.trueTrack, 
                            selectedAircraft?.icao24 === aircraft.icao24
                        )}
                        eventHandlers={{
                            click: () => onAircraftSelect(aircraft)
                        }}
                    >
                        <Popup>
                            <div>
                                <strong>Рейс: {aircraft.callSign || 'N/A'}</strong><br />
                                Страна: {aircraft.country}<br />
                                Высота: {aircraft.geoAltitude?.toFixed(0)} м<br />
                                Скорость: {aircraft.velocity?.toFixed(0)} м/с<br />
                                Курс: {aircraft.trueTrack?.toFixed(0) || 'N/A'}°
                            </div>
                        </Popup>
                    </Marker>
                ))}
                
                <MapUpdater selectedAircraft={selectedAircraft} />
            </MapContainer>
        </div>
    );
};

export default AircraftMap;