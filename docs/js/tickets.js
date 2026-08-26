const TICKETS_KEY = 'mass_tickets';

function getTickets() {
    try {
        return JSON.parse(localStorage.getItem(TICKETS_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function removeTicket(id) {
    const tickets = getTickets().filter(t => t.id !== id);
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
    render();
}

function barcode() {
    return Array.from({ length: 26 })
        .map(() => `<span style="height:${8 + Math.round(Math.random() * 20)}px"></span>`)
        .join('');
}

function render() {
    const list = document.getElementById('ticketList');
    const tickets = getTickets();
    const clearAllBtn = document.getElementById('clearAllBtn'); // give your button this id

    clearAllBtn.style.display = tickets.length < 2 ? 'none' : '';

    if (tickets.length === 0) {
        list.innerHTML = `
            <div class="empty-state">
                <span class="section-label">NOTHING BOOKED YET</span>
                <h2>your seat's still empty.</h2>
                <a href="showtimes.html">BROWSE SHOWTIMES &rarr;</a>
            </div>
        `;
        return;
    }

    list.innerHTML = tickets.map(t => `
        <article class="ticket-card">
            <img class="ticket-poster" src="${t.poster}" alt="${t.movieTitle}">

            <div class="ticket-main">
                <div class="ticket-top">
                    <div>
                        <h3>${t.movieTitle}</h3>
                        <p class="ticket-sub">${t.theatreName}</p>
                    </div>
                    <span class="format-label">${t.format}</span>
                </div>

                <div class="ticket-info-row">
                    <span>${t.dateLabel}</span>
                    <span>${t.time}</span>
                    <span>${t.theatreLocation}</span>
                </div>

                <div class="seat-chips">
                    ${t.seats.map(s => `<span class="seat-chip">${s}</span>`).join('')}
                </div>
            </div>

            <div class="ticket-stub">
                <div class="barcode">${barcode()}</div>
                <span class="ticket-id">${t.id}</span>
                <button class="cancel-link" onclick="removeTicket('${t.id}')">CANCEL</button>
            </div>
        </article>
    `).join('');
}

function removeAllTickets() {
    document.getElementById('confirmOverlay').classList.add('active');
}

function closeConfirm() {
    document.getElementById('confirmOverlay').classList.remove('active');
}

function confirmDeleteAll() {
    localStorage.setItem(TICKETS_KEY, JSON.stringify([]));
    closeConfirm();
    render();
}

render();

document.addEventListener("DOMContentLoaded", function () {

    var menuToggle = document.getElementById("menu-toggle");
    var menu = document.getElementById("site-menu");

    if (menuToggle && menu) {
        menuToggle.addEventListener("click", function () {
            var isOpen = menu.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });

        // Close the mobile menu after choosing a link
        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                menu.classList.remove("is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }
});
