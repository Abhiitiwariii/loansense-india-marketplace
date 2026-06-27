// Digital Clock - Multi Timezone Application

class WorldClock {
    constructor() {
        this.timezones = this.loadTimezones() || ['Asia/Kolkata', 'America/New_York', 'Europe/London'];
        this.updateInterval = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.render();
        this.startUpdatingTime();
    }

    setupEventListeners() {
        const addBtn = document.getElementById('addTimezoneBtn');
        const input = document.getElementById('timezoneInput');
        const clearBtn = document.getElementById('clearAllBtn');
        const presetBtns = document.querySelectorAll('.preset-btn');

        addBtn.addEventListener('click', () => this.addTimezone());
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTimezone();
        });
        clearBtn.addEventListener('click', () => this.clearAllTimezones());
        presetBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.addTimezone(e.target.dataset.timezone);
            });
        });
    }

    addTimezone(timezone = null) {
        const input = document.getElementById('timezoneInput');
        const tz = timezone || input.value.trim();

        if (!tz) {
            this.showMessage('Please enter a timezone', 'error');
            return;
        }

        if (!this.isValidTimezone(tz)) {
            this.showMessage(`Invalid timezone: ${tz}`, 'error');
            return;
        }

        if (this.timezones.includes(tz)) {
            this.showMessage(`${tz} is already added`, 'warning');
            return;
        }

        this.timezones.push(tz);
        this.saveTimezones();
        this.render();
        input.value = '';
        this.showMessage(`Added ${tz}`, 'success');
    }

    removeTimezone(timezone) {
        this.timezones = this.timezones.filter(tz => tz !== timezone);
        this.saveTimezones();
        this.render();
    }

    clearAllTimezones() {
        if (confirm('Are you sure you want to remove all timezones?')) {
            this.timezones = [];
            this.saveTimezones();
            this.render();
            this.showMessage('All timezones cleared', 'success');
        }
    }

    isValidTimezone(timezone) {
        try {
            new Intl.DateTimeFormat('en-US', { timeZone: timezone });
            return true;
        } catch {
            return false;
        }
    }

    getTimeInTimezone(timezone) {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });

        const parts = {};
        formatter.formatToParts(now).forEach(part => {
            parts[part.type] = part.value;
        });

        return {
            time: `${parts.hour}:${parts.minute}:${parts.second}`,
            date: `${parts.month}/${parts.day}/${parts.year}`,
            offset: this.getTimezoneOffset(timezone)
        };
    }

    getTimezoneOffset(timezone) {
        const now = new Date();
        const utcDate = new Date(now.toLocaleString('en-US', { timeZone: 'UTC' }));
        const tzDate = new Date(now.toLocaleString('en-US', { timeZone: timezone }));
        const offsetMs = tzDate - utcDate;
        const offsetHours = Math.floor(offsetMs / (1000 * 60 * 60));
        const offsetMins = Math.abs(Math.floor((offsetMs % (1000 * 60 * 60)) / (1000 * 60)));
        const sign = offsetHours >= 0 ? '+' : '';
        return `UTC ${sign}${offsetHours}:${String(offsetMins).padStart(2, '0')}`;
    }

    render() {
        const container = document.getElementById('clocksContainer');

        if (this.timezones.length === 0) {
            container.innerHTML = '<div class="empty-message">No timezones added. Add one to get started!</div>';
            return;
        }

        container.innerHTML = this.timezones.map(timezone => {
            const { time, date, offset } = this.getTimeInTimezone(timezone);
            return `
                <div class="clock-card">
                    <button class="remove-btn" data-timezone="${timezone}">×</button>
                    <div class="clock-timezone">${timezone}</div>
                    <div class="clock-offset">${offset}</div>
                    <div class="clock-time">${time}</div>
                    <div class="clock-date">${date}</div>
                </div>
            `;
        }).join('');

        // Add remove button listeners
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.removeTimezone(e.target.dataset.timezone);
            });
        });
    }

    startUpdatingTime() {
        // Update every second
        this.updateInterval = setInterval(() => {
            this.updateClocks();
        }, 1000);
    }

    updateClocks() {
        const timeElements = document.querySelectorAll('.clock-time');
        const dateElements = document.querySelectorAll('.clock-date');
        const offsetElements = document.querySelectorAll('.clock-offset');

        this.timezones.forEach((timezone, index) => {
            const { time, date, offset } = this.getTimeInTimezone(timezone);
            if (timeElements[index]) timeElements[index].textContent = time;
            if (dateElements[index]) dateElements[index].textContent = date;
            if (offsetElements[index]) offsetElements[index].textContent = offset;
        });
    }

    saveTimezones() {
        localStorage.setItem('worldClockTimezones', JSON.stringify(this.timezones));
    }

    loadTimezones() {
        const saved = localStorage.getItem('worldClockTimezones');
        return saved ? JSON.parse(saved) : null;
    }

    showMessage(message, type) {
        // Create a simple notification
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 20px;
            background: ${type === 'error' ? '#ff6b6b' : type === 'warning' ? '#ffd93d' : '#6bcf7f'};
            color: ${type === 'warning' ? '#333' : 'white'};
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            font-weight: 500;
            animation: slideInRight 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize the clock when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new WorldClock();
});