function ClockDisplay({ currentTime }) {
    const formatTime = (date) => {
        let hours = date.getHours();
        const minutes = date.getMinutes().toString().padStart(2, '0');
        const seconds = date.getSeconds().toString().padStart(2, '0');
        const period = hours >= 12 ? 'PM' : 'AM';

        // Convert to 12-hour format
        hours = hours % 12 || 12;
        hours = hours.toString().padStart(2, '0');

        return { hours, minutes, seconds, period };
    };

    const formatDate = (date) => {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    };

    const { hours, minutes, seconds, period } = formatTime(currentTime);

    return (
        <div className="clock-display">
            <div className="time">
                {hours}:{minutes}:{seconds}
            </div>
            <div className="date">
                {formatDate(currentTime)}
                <span className="period">{period}</span>
            </div>
        </div>
    );
}

export default ClockDisplay;
