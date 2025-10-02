function updateClock() {
    
    const dateTimeElement = document.getElementById('datetime');

    const now = new Date();

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    };

    dateTimeElement.textContent = now.toLocaleDateString('id-ID', options);
}

window.onload = updateClock;

setInterval(updateClock, 1000);