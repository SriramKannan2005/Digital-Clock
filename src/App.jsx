import { useState, useEffect } from 'react';
import ClockDisplay from './components/ClockDisplay';
import AlarmSection from './components/AlarmSection';
import './App.css';

function App() {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [alarms, setAlarms] = useState([]);
    const [newAlarmTime, setNewAlarmTime] = useState('');

    // Update time every second using setInterval in useEffect
    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);

        // Cleanup function to clear interval when component unmounts
        return () => clearInterval(intervalId);
    }, []);

    // Check alarms every time currentTime updates
    useEffect(() => {
        const currentTimeString = formatTimeForComparison(currentTime);

        alarms.forEach((alarm, index) => {
            if (alarm.time === currentTimeString && alarm.active && !alarm.ringing) {
                // Trigger alarm
                triggerAlarm(index);
            }
        });
    }, [currentTime, alarms]);

    const formatTimeForComparison = (date) => {
        const hours = date.getHours().toString().padStart(2, '0');
        const minutes = date.getMinutes().toString().padStart(2, '0');
        return `${hours}:${minutes}`;
    };

    const addAlarm = () => {
        if (!newAlarmTime) return;

        const newAlarm = {
            id: Date.now(),
            time: newAlarmTime,
            active: true,
            ringing: false
        };

        setAlarms([...alarms, newAlarm]);
        setNewAlarmTime('');
    };

    const triggerAlarm = (index) => {
        const updatedAlarms = [...alarms];
        updatedAlarms[index].ringing = true;
        setAlarms(updatedAlarms);

        // Play alarm sound (using Web Audio API for a beep)
        playAlarmSound();

        // Show browser notification if permitted
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('⏰ Alarm!', {
                body: `Your alarm for ${alarms[index].time} is ringing!`,
                icon: '⏰'
            });
        }
    };

    const playAlarmSound = () => {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'sine';

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 1);

        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 1);
    };

    const stopAlarm = (index) => {
        const updatedAlarms = [...alarms];
        updatedAlarms[index].ringing = false;
        updatedAlarms[index].active = false;
        setAlarms(updatedAlarms);
    };

    const deleteAlarm = (index) => {
        const updatedAlarms = alarms.filter((_, i) => i !== index);
        setAlarms(updatedAlarms);
    };

    const toggleAlarm = (index) => {
        const updatedAlarms = [...alarms];
        updatedAlarms[index].active = !updatedAlarms[index].active;
        updatedAlarms[index].ringing = false;
        setAlarms(updatedAlarms);
    };

    // Request notification permission on mount
    useEffect(() => {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }, []);

    return (
        <div className="clock-container">
            <div className="header">
                <h1>Digital Clock & Alarm</h1>
                <p>Live time display with alarm functionality</p>
            </div>

            <ClockDisplay currentTime={currentTime} />
            <AlarmSection
                alarms={alarms}
                newAlarmTime={newAlarmTime}
                setNewAlarmTime={setNewAlarmTime}
                addAlarm={addAlarm}
                stopAlarm={stopAlarm}
                deleteAlarm={deleteAlarm}
                toggleAlarm={toggleAlarm}
            />
        </div>
    );
}

export default App;
