// Discipline Mode App - Main Logic

class DisciplineApp {
    constructor() {
        this.data = this.loadData();
        this.currentMonth = new Date();
        this.urgeTimer = null;
        this.urgeTimeLeft = this.data.settings.urgeTimer * 60;
        this.quotes = [
            { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
            { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
            { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
            { text: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
            { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
            { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
            { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
            { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" }
        ];
        
        this.badges = [
            { days: 7, icon: "🔥", name: "Week Warrior" },
            { days: 30, icon: "💪", name: "Month Master" },
            { days: 100, icon: "👑", name: "Century King" },
            { days: 365, icon: "⭐", name: "Year Legend" },
            { days: 500, icon: "🚀", name: "Elite Rise" },
            { days: 1000, icon: "🏆", name: "Immortal" },
            { days: 1500, icon: "💎", name: "Legend" },
            { days: 2000, icon: "🌟", name: "Forever" }
        ];

        this.init();
    }

    init() {
        this.attachEventListeners();
        this.updateUI();
        this.renderQuote();
        this.checkDailyReset();
        this.registerServiceWorker();
        if ('serviceWorkerContainer' in navigator) {
            navigator.serviceWorker.ready.then(() => {
                this.setupNotifications();
            });
        }
    }

    attachEventListeners() {
        // Settings
        document.getElementById('settingsBtn').addEventListener('click', () => this.openSettings());
        document.getElementById('closeSettings').addEventListener('click', () => this.closeSettings());
        
        // Check-in
        document.getElementById('checkinBtn').addEventListener('click', () => this.checkIn());
        
        // Urge Mode
        document.getElementById('urgeBtn').addEventListener('click', () => this.openUrgeMode());
        document.getElementById('closeUrge').addEventListener('click', () => this.closeUrgeMode());
        
        // Calendar
        document.getElementById('prevMonth').addEventListener('click', () => this.prevMonth());
        document.getElementById('nextMonth').addEventListener('click', () => this.nextMonth());
        
        // Settings Form
        document.getElementById('notificationToggle').addEventListener('click', (e) => {
            this.data.settings.notifications = !this.data.settings.notifications;
            e.target.classList.toggle('active');
            this.saveData();
        });
        
        document.getElementById('urgeTimer').addEventListener('change', (e) => {
            this.data.settings.urgeTimer = parseInt(e.target.value);
            this.saveData();
        });
        
        document.getElementById('dailyGoalTime').addEventListener('change', (e) => {
            this.data.settings.dailyGoalTime = e.target.value;
            this.saveData();
        });
        
        document.getElementById('resetBtn').addEventListener('click', () => this.confirmReset());
        document.getElementById('cancelReset').addEventListener('click', () => this.cancelReset());
        document.getElementById('confirmReset').addEventListener('click', () => this.resetAllData());
        
        // Urge Actions
        document.querySelectorAll('.urge-action').forEach(action => {
            action.addEventListener('click', () => this.completeUrgeAction(action.id));
        });

        // Modal close on overlay click
        document.getElementById('settingsModal').addEventListener('click', (e) => {
            if (e.target.id === 'settingsModal') this.closeSettings();
        });
        
        document.getElementById('urgeModal').addEventListener('click', (e) => {
            if (e.target.id === 'urgeModal') this.closeUrgeMode();
        });
        
        document.getElementById('confirmModal').addEventListener('click', (e) => {
            if (e.target.id === 'confirmModal') this.cancelReset();
        });
    }

    loadData() {
        const saved = localStorage.getItem('disciplineData');
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            checkIns: [],
            streaks: [],
            bestStreak: 0,
            currentStreak: 0,
            settings: {
                notifications: true,
                urgeTimer: 5,
                dailyGoalTime: "09:00"
            }
        };
    }

    saveData() {
        localStorage.setItem('disciplineData', JSON.stringify(this.data));
        this.updateUI();
    }

    checkDailyReset() {
        const today = new Date().toDateString();
        if (this.data.lastReset !== today) {
            this.data.lastReset = today;
            this.calculateStreaks();
            this.saveData();
        }
    }

    checkIn() {
        const today = new Date().toDateString();
        
        if (this.data.checkIns.includes(today)) {
            alert('Already checked in today! Come back tomorrow! 💪');
            return;
        }
        
        this.data.checkIns.push(today);
        this.calculateStreaks();
        this.saveData();
        
        this.showNotification('Check-in Successful! 🎉', 'Great job! Keep up the discipline.');
        
        // Button animation
        const btn = document.getElementById('checkinBtn');
        btn.disabled = true;
        btn.textContent = '✓ Checked In';
        
        setTimeout(() => {
            btn.disabled = false;
            btn.textContent = '✓ Check In Today';
        }, 2000);
    }

    calculateStreaks() {
        const checkInDates = this.data.checkIns.map(d => new Date(d));
        checkInDates.sort((a, b) => a - b);
        
        let currentStreak = 0;
        let maxStreak = 0;
        let streaks = [];
        
        for (let i = 0; i < checkInDates.length; i++) {
            if (i === 0) {
                currentStreak = 1;
            } else {
                const dayDiff = Math.floor((checkInDates[i] - checkInDates[i-1]) / (1000 * 60 * 60 * 24));
                if (dayDiff === 1) {
                    currentStreak++;
                } else {
                    if (currentStreak > 0) streaks.push(currentStreak);
                    currentStreak = 1;
                }
            }
        }
        if (currentStreak > 0) streaks.push(currentStreak);
        
        // Check if current streak is still valid
        const today = new Date();
        const lastCheckIn = checkInDates[checkInDates.length - 1];
        const daysSinceLastCheckIn = Math.floor((today - lastCheckIn) / (1000 * 60 * 60 * 24));
        
        if (daysSinceLastCheckIn > 1) {
            currentStreak = 0;
        }
        
        this.data.streaks = streaks;
        this.data.bestStreak = Math.max(...streaks, 0);
        this.data.currentStreak = currentStreak;
    }

    openSettings() {
        document.getElementById('settingsModal').classList.add('active');
        document.getElementById('notificationToggle').classList.toggle('active', this.data.settings.notifications);
        document.getElementById('urgeTimer').value = this.data.settings.urgeTimer;
        document.getElementById('dailyGoalTime').value = this.data.settings.dailyGoalTime;
    }

    closeSettings() {
        document.getElementById('settingsModal').classList.remove('active');
    }

    openUrgeMode() {
        document.getElementById('urgeModal').classList.add('active');
        this.startUrgeTimer();
    }

    closeUrgeMode() {
        document.getElementById('urgeModal').classList.remove('active');
        if (this.urgeTimer) clearInterval(this.urgeTimer);
    }

    startUrgeTimer() {
        this.urgeTimeLeft = this.data.settings.urgeTimer * 60;
        const startTime = Date.now();
        const duration = this.urgeTimeLeft * 1000;
        
        this.urgeTimer = setInterval(() => {
            const elapsed = (Date.now() - startTime) / 1000;
            this.urgeTimeLeft = Math.max(0, this.data.settings.urgeTimer * 60 - Math.floor(elapsed));
            
            const minutes = Math.floor(this.urgeTimeLeft / 60);
            const seconds = this.urgeTimeLeft % 60;
            document.getElementById('timerDisplay').textContent = 
                `${minutes}:${seconds.toString().padStart(2, '0')}`;
            
            const progress = (elapsed / (this.urgeTimeLeft + elapsed)) * 100;
            document.getElementById('timerProgress').style.width = (100 - progress) + '%';
            
            if (this.urgeTimeLeft <= 0) {
                clearInterval(this.urgeTimer);
                this.showNotification('Timer Complete! 🎉', 'You made it through! Great job!');
                setTimeout(() => this.closeUrgeMode(), 2000);
            }
        }, 100);
    }

    completeUrgeAction(actionId) {
        const actions = {
            'breatheAction': 'Deep breathing started... 🫁',
            'waterAction': 'Hydration boost! 💧',
            'exerciseAction': 'Exercise time! 💪',
            'walkAction': 'Get moving! 🚶'
        };
        
        this.showNotification('Action Started!', actions[actionId]);
    }

    confirmReset() {
        document.getElementById('confirmModal').classList.add('active');
    }

    cancelReset() {
        document.getElementById('confirmModal').classList.remove('active');
    }

    resetAllData() {
        if (confirm('Are you absolutely sure? This cannot be undone!')) {
            localStorage.removeItem('disciplineData');
            this.data = this.loadData();
            this.saveData();
            this.cancelReset();
            this.showNotification('Data Reset', 'All data has been cleared. Start fresh! 🚀');
        }
    }

    prevMonth() {
        this.currentMonth.setMonth(this.currentMonth.getMonth() - 1);
        this.renderCalendar();
    }

    nextMonth() {
        this.currentMonth.setMonth(this.currentMonth.getMonth() + 1);
        this.renderCalendar();
    }

    renderCalendar() {
        const year = this.currentMonth.getFullYear();
        const month = this.currentMonth.getMonth();
        
        document.getElementById('calendarMonth').textContent = 
            new Date(year, month).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        const grid = document.getElementById('calendarGrid');
        grid.innerHTML = '';
        
        // Day headers
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            const header = document.createElement('div');
            header.className = 'calendar-day-header';
            header.textContent = day;
            grid.appendChild(header);
        });
        
        // Empty cells
        for (let i = 0; i < firstDay; i++) {
            const empty = document.createElement('div');
            empty.className = 'calendar-day empty';
            grid.appendChild(empty);
        }
        
        // Days
        const today = new Date().toDateString();
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = new Date(year, month, day).toDateString();
            const dayEl = document.createElement('div');
            dayEl.className = 'calendar-day';
            dayEl.textContent = day;
            
            if (dateStr === today) dayEl.classList.add('today');
            if (this.data.checkIns.includes(dateStr)) dayEl.classList.add('success');
            
            grid.appendChild(dayEl);
        }
    }

    updateUI() {
        // Counter
        const totalDays = this.data.checkIns.length;
        document.getElementById('counterNumber').textContent = totalDays;
        
        // Stats
        const currentStreak = this.data.currentStreak || 0;
        document.getElementById('currentStreak').textContent = currentStreak;
        document.getElementById('bestStreak').textContent = this.data.bestStreak;
        document.getElementById('totalDays').textContent = totalDays;
        
        // Progress ring
        const progressRing = document.getElementById('progressRing');
        const circumference = 2 * Math.PI * 90;
        const progress = (totalDays % 100) / 100;
        const offset = circumference - (progress * circumference);
        progressRing.style.strokeDasharray = circumference;
        progressRing.style.strokeDashoffset = offset;
        
        // Check-in button
        const today = new Date().toDateString();
        const checkinBtn = document.getElementById('checkinBtn');
        if (this.data.checkIns.includes(today)) {
            checkinBtn.disabled = true;
            checkinBtn.textContent = '✓ Checked In';
        } else {
            checkinBtn.disabled = false;
            checkinBtn.textContent = '✓ Check In Today';
        }
        
        // Badges
        this.renderBadges();
        
        // Calendar
        this.renderCalendar();
        
        // Charts
        this.renderCharts();
    }

    renderBadges() {
        const grid = document.getElementById('badgesGrid');
        grid.innerHTML = '';
        
        this.badges.forEach(badge => {
            const badgeEl = document.createElement('div');
            badgeEl.className = 'badge';
            
            const currentStreak = this.data.currentStreak || 0;
            if (currentStreak >= badge.days) {
                badgeEl.classList.add('earned');
            }
            
            badgeEl.innerHTML = `
                <div class="badge-icon">${badge.icon}</div>
                <div class="badge-days">${badge.days}d</div>
                <div class="badge-name">${badge.name}</div>
                ${currentStreak < badge.days ? '<div class="badge-lock">🔒</div>' : ''}
            `;
            
            grid.appendChild(badgeEl);
        });
    }

    renderCharts() {
        this.renderWeekChart();
        this.renderMonthChart();
    }

    renderWeekChart() {
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const chart = document.getElementById('weekChart');
        chart.innerHTML = '';
        
        const today = new Date();
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toDateString();
            const completed = this.data.checkIns.includes(dateStr);
            
            const item = document.createElement('div');
            item.className = 'bar-item';
            item.innerHTML = `
                <div class="bar ${completed ? 'success' : 'missed'}" style="height: ${completed ? '100%' : '20%'}"></div>
                <div class="bar-label">${days[date.getDay()]}</div>
            `;
            chart.appendChild(item);
        }
    }

    renderMonthChart() {
        const chart = document.getElementById('monthChart');
        chart.innerHTML = '';
        
        const today = new Date();
        const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
        
        for (let i = 0; i < 7; i++) {
            const date = new Date(today.getFullYear(), today.getMonth(), (i + 1) * Math.ceil(daysInMonth / 7));
            const dateStr = date.toDateString();
            const completed = this.data.checkIns.includes(dateStr);
            
            const item = document.createElement('div');
            item.className = 'bar-item';
            item.innerHTML = `
                <div class="bar ${completed ? 'success' : 'missed'}" style="height: ${completed ? '100%' : '20%'}"></div>
                <div class="bar-label">W${i + 1}</div>
            `;
            chart.appendChild(item);
        }
    }

    renderQuote() {
        const quote = this.quotes[Math.floor(Math.random() * this.quotes.length)];
        document.getElementById('quoteText').textContent = `"${quote.text}"`;
        document.getElementById('quoteAuthor').textContent = `— ${quote.author}`;
    }

    showNotification(title, body) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, { body });
        }
    }

    setupNotifications() {
        if ('Notification' in window && Notification.permission !== 'granted') {
            Notification.requestPermission();
        }
    }

    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('service-worker.js').catch(() => {});
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new DisciplineApp();
});