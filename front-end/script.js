const form = document.getElementById('eventForm');
const eventsList = document.getElementById('eventsList');

const API_URL = 'http://localhost:5000/api/calendar/events';

form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const date = document.getElementById('date').value;

    await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, date })
    });

    form.reset();
    loadEvents();
});

async function loadEvents() {
    const response = await fetch(API_URL);
    const events = await response.json();
    eventsList.innerHTML = events.map(ev => `<li>${ev.summary} - ${new Date(ev.start.dateTime).toLocaleString()}</li>`).join('');
}

loadEvents();
