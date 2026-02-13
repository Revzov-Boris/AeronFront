import React from 'react';
import './AircraftInfo.css';

const formatValue = (value) => {
    if (value === null || value === undefined) return 'N/A';
    if (typeof value === 'number') return value.toFixed(2);
    if (typeof value === 'boolean') return value ? 'Да' : 'Нет';
    return value.toString();
};

const AircraftInfo = ({ aircraft, onClose }) => {
    if (!aircraft) {
        return (
            <div className="no-selection">
                Выберите самолет на карте
            </div>
        );
    }

    const fields = [
        { label: 'ICAO24', key: 'icao24' },
        { label: 'Страна', key: 'country' },
        { label: 'Категория', key: 'category' },
        { label: 'Последний контакт', key: 'lastContact' },
        { label: 'Время позиции', key: 'timePosition' },
        { label: 'Позывной', key: 'callSign' },
        { label: 'Широта', key: 'latitude', unit: '°' },
        { label: 'Долгота', key: 'longitude', unit: '°' },
        { label: 'Барометрическая высота', key: 'baroAltitude', unit: ' м' },
        { label: 'Геометрическая высота', key: 'geoAltitude', unit: ' м' },
        { label: 'Скорость', key: 'velocity', unit: ' м/с' },
        { label: 'Вертикальная скорость', key: 'verticalRate', unit: ' м/с' },
        { label: 'Курс', key: 'trueTrack', unit: '°' },
        { label: 'На земле', key: 'onGround', type: 'boolean' },
        { label: 'SPI', key: 'spi', type: 'boolean' },
        { label: 'Источник позиции', key: 'positionSource' },
        { label: 'Squawk', key: 'squawk' }
    ];

    return (
        <div className="aircraft-info">
            <div className="aircraft-info-header">
                <h3>Информация о самолете {aircraft.callSign || aircraft.icao24}</h3>
                <button className="close-button" onClick={onClose}>&times;</button>
            </div>
            <div className="aircraft-info-content">
                {fields.map(({ label, key, unit, type }) => {
                    const value = aircraft[key];
                    
                    if (type === 'boolean') {
                        return (
                            <div className="info-row" key={key}>
                                <span className="info-label">{label}:</span>
                                <span className="info-value">
                                    <span className={`boolean-value ${value ? 'true' : 'false'}`}>
                                        {value ? 'Да' : 'Нет'}
                                    </span>
                                </span>
                            </div>
                        );
                    }

                    return (
                        <div className="info-row" key={key}>
                            <span className="info-label">{label}:</span>
                            <span className="info-value">
                                {formatValue(value)}{unit || ''}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default AircraftInfo;