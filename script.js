function generateTicket() {
    // Collect passenger details
    const name = document.getElementById("name").value;
    const from = document.getElementById("from").value;
    const to = document.getElementById("to").value;
    const date = document.getElementById("date").value;
    const travelClass = document.getElementById("class").value;

    // Queue implementation (FIFO)
    const ticketQueue = [];

    // Enqueue (add ticket to queue)
    ticketQueue.push({
        name,
        from,
        to,
        date,
        travelClass
    });

    // Dequeue (process first ticket)
    const currentTicket = ticketQueue.shift();

    // Display details
    document.getElementById("tname").textContent = currentTicket.name;
    document.getElementById("tfrom").textContent = currentTicket.from;
    document.getElementById("tto").textContent = currentTicket.to;
    document.getElementById("tdate").textContent = currentTicket.date;
    document.getElementById("tclass").textContent = currentTicket.travelClass;

    // Show ticket section
    document.getElementById("ticket").style.display = "block";
}