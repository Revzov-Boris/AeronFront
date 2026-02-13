import React, { useState, useEffect } from 'react';
import AircraftMap from '../components/Map/Map';
import AircraftInfo from '../components/AircraftInfo/AircraftInfo';
import { getAircrafts } from '../services/api';

const MapPage = () => {
    const [aircrafts, setAircrafts] = useState([]);
    const [selectedAircraft, setSelectedAircraft] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchAircrafts = async () => {
            try {
                setLoading(true);
                const data = await getAircrafts();
                setAircrafts(data);
                setError(null);
            } catch (err) {
                setError('Ошибка при загрузке данных о самолетах');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchAircrafts();
        
        // Обновление данных каждые 30 секунд
        const interval = setInterval(fetchAircrafts, 30000);
        
        return () => clearInterval(interval);
    }, []);

    const handleAircraftSelect = (aircraft) => {
        setSelectedAircraft(aircraft);
    };

    const handleCloseInfo = () => {
        setSelectedAircraft(null);
    };

    if (loading && aircrafts.length === 0) {
        return <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100vh',
            fontSize: '1.5rem',
            color: '#666'
        }}>
            Загрузка данных...
        </div>;
    }

    if (error) {
        return <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            height: '100vh',
            fontSize: '1.5rem',
            color: '#dc3545',
            textAlign: 'center'
        }}>
            {error}
        </div>;
    }

    return (
        <div style={{ position: 'relative', width: '100vw', height: '100vh' }}>
            <AircraftMap 
                aircrafts={aircrafts}
                onAircraftSelect={handleAircraftSelect}
                selectedAircraft={selectedAircraft}
            />
            <AircraftInfo 
                aircraft={selectedAircraft}
                onClose={handleCloseInfo}
            />
        </div>
    );
};

export default MapPage;