// ===== renderTracking =====
function renderTracking() {
    const statuses = ["All Requests", "Pending", "Accepted", "Rejected"];
    const shown = trackingFilter === "All Requests" ? rentalRequests : rentalRequests.filter(r => r.status === trackingFilter);
    app.innerHTML = `
        ${brandedBackHeader("profile")}
        <section class="tracking-screen">
            <h1>My Rental Requests</h1>
            <div class="status-tabs">${statuses.map(s => `<button class="${trackingFilter === s ? "active" : ""}" onclick="setTrackingFilter('${s}')">${s}</button>`).join("")}</div>
            <div class="tracking-list">
                ${shown.map(request => `
                    <article class="tracking-card">
                        <div class="request-thumb"><img src="${request.image}" alt="${request.item}"></div>
                        <div class="tracking-item"><strong>${request.item}</strong><span>Owner: ${request.owner}</span><span>${request.dates}</span></div>
                        <div class="tracking-status"><span>Status</span><strong class="status-pill status-${request.status.toLowerCase()}"><i aria-hidden="true">${request.status === "Accepted" ? "✓" : request.status === "Rejected" ? "×": "•"}</i>${request.status}</strong></div>
                        <a href="#item-${request.productId}">View details</a>
                    </article>
                `).join("") || `<p class="empty-message">No ${trackingFilter.toLowerCase()}.</p>`}
            </div>
        </section>
    `;
}

// ===== setTrackingFilter =====
function setTrackingFilter(status) { trackingFilter = status; renderTracking(); }

// ===== renderIncoming =====
function renderIncoming() {
    const myRequests = incomingRequests.filter(
        request => request.ownerId === savedAccount.id
    );

    app.innerHTML = `
        ${standardHeader("Incoming Rental Requests", "profile")}
        <section class="incoming-screen">
            ${myRequests.length ? myRequests.map(request => `
                <article class="incoming-card">
                    <div class="incoming-thumb">
                        <img src="${request.image}" alt="${request.item}">
                    </div>
                    <div class="incoming-info">
                        <strong>${request.item}</strong>
                        <span>Requested by: ${request.requester}</span>
                        <span>${request.dates}</span>
                    </div>
                    <div class="incoming-actions">
                        ${request.status === "Pending" ? `
                            <button onclick="updateIncoming(${request.id}, 'Accepted')">Accept</button>
                            <button onclick="updateIncoming(${request.id}, 'Rejected')">Decline</button>
                        ` : `
                            <strong class="status-pill status-${request.status.toLowerCase()}">
                                ${request.status}
                            </strong>
                        `}
                    </div>
                </article>
            `).join("") : `<p class="empty-message">No incoming rental requests yet.</p>`}
        </section>
    `;
}

// ===== updateIncoming =====
function updateIncoming(id, status) {
    incomingRequests = incomingRequests.map(request =>
        request.id === id ? { ...request, status } : request
    );

    localStorage.setItem("incomingRequests", JSON.stringify(incomingRequests));
    renderIncoming();
    showToast(`Request ${status.toLowerCase()}.`);
}