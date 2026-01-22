import AlarmItem from './AlarmItem';

function AlarmSection({ alarms, newAlarmTime, setNewAlarmTime, addAlarm, stopAlarm, deleteAlarm, toggleAlarm }) {
    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            addAlarm();
        }
    };

    return (
        <div className="alarm-section">
            <div className="alarm-header">
                <h2>
                    <span className="alarm-icon">⏰</span>
                    Alarms
                </h2>
            </div>

            <div className="alarm-controls">
                <input
                    type="time"
                    className="time-input"
                    value={newAlarmTime}
                    onChange={(e) => setNewAlarmTime(e.target.value)}
                    onKeyPress={handleKeyPress}
                    id="alarm-time-input"
                />
                <button
                    className="btn btn-primary"
                    onClick={addAlarm}
                    disabled={!newAlarmTime}
                >
                    <span>➕</span>
                    Add Alarm
                </button>
            </div>

            <div className="alarm-list">
                {alarms.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-state-icon">🔕</div>
                        <p>No alarms set. Add one to get started!</p>
                    </div>
                ) : (
                    alarms.map((alarm, index) => (
                        <AlarmItem
                            key={alarm.id}
                            alarm={alarm}
                            index={index}
                            stopAlarm={stopAlarm}
                            deleteAlarm={deleteAlarm}
                            toggleAlarm={toggleAlarm}
                        />
                    ))
                )}
            </div>
        </div>
    );
}

export default AlarmSection;
