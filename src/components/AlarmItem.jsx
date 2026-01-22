function AlarmItem({ alarm, index, stopAlarm, deleteAlarm, toggleAlarm }) {
    const formatDisplayTime = (time24) => {
        const [hours24, minutes] = time24.split(':');
        let hours = parseInt(hours24);
        const period = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        return `${hours}:${minutes} ${period}`;
    };

    return (
        <div className={`alarm-item ${alarm.active ? 'active' : ''} ${alarm.ringing ? 'ringing' : ''}`}>
            <div className="alarm-time">
                {formatDisplayTime(alarm.time)}
            </div>
            <div className="alarm-status">
                {alarm.ringing ? (
                    <>
                        <span className="status-badge ringing">🔔 Ringing</span>
                        <button
                            className="btn btn-danger btn-small"
                            onClick={() => stopAlarm(index)}
                        >
                            Stop
                        </button>
                    </>
                ) : (
                    <>
                        <span className={`status-badge ${alarm.active ? 'active' : ''}`}>
                            {alarm.active ? '✓ Active' : '○ Inactive'}
                        </span>
                        <button
                            className="btn btn-primary btn-small"
                            onClick={() => toggleAlarm(index)}
                        >
                            {alarm.active ? 'Disable' : 'Enable'}
                        </button>
                        <button
                            className="btn btn-danger btn-small"
                            onClick={() => deleteAlarm(index)}
                        >
                            Delete
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

export default AlarmItem;
