const avatarColors = ["#e67e22", "#2980b9", "#8e44ad", "#27ae60", "#c0392b", "#f39c12"];

export function createProfileCard(name, role) {
    const card = document.createElement("div");
    card.className = "profile-card";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = name.charAt(0).toUpperCase();
    avatar.style.backgroundColor = avatarColors[Math.floor(Math.random() * avatarColors.length)];

    const info = document.createElement("div");
    info.className = "profile-info";
    info.innerHTML = `<h3>${name}</h3><p>${role}</p>`;

    const social = document.createElement("div");
    social.className = "social-icons";
    social.innerHTML = `<span>🌐</span><span>💼</span><span>✉️</span>`;

    const removeBtn = document.createElement("button");
    removeBtn.className = "removeBtn";
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
        card.style.opacity = "0";
        setTimeout(() => {
            card.remove();
            removeFromStorage(name, role);
        }, 300);
    });

    card.appendChild(avatar);
    card.appendChild(info);
    card.appendChild(social);
    card.appendChild(removeBtn);

    return card;
}

export function saveToStorage(name, role) {
    const profiles = JSON.parse(localStorage.getItem("profiles")) || [];
    profiles.push({ name, role });
    localStorage.setItem("profiles", JSON.stringify(profiles));
}

export function loadFromStorage() {
    return JSON.parse(localStorage.getItem("profiles")) || [];
}

export function removeFromStorage(name, role) {
    let profiles = JSON.parse(localStorage.getItem("profiles")) || [];
    profiles = profiles.filter(p => !(p.name === name && p.role === role));
    localStorage.setItem("profiles", JSON.stringify(profiles));
}
