import { createProfileCard, saveToStorage, loadFromStorage } from './profileModule.js';

const addProfileBtn = document.getElementById("addProfileBtn");
const cardContainer = document.getElementById("cardContainer");

const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const profileForm = document.getElementById("profileForm");
const nameInput = document.getElementById("nameInput");
const roleInput = document.getElementById("roleInput");
const avatarPreview = document.getElementById("avatarPreview");

// Load saved profiles
window.addEventListener("DOMContentLoaded", () => {
    const savedProfiles = loadFromStorage();
    savedProfiles.forEach(profile => {
        const card = createProfileCard(profile.name, profile.role);
        cardContainer.appendChild(card);
    });
});

// Show modal
addProfileBtn.addEventListener("click", () => {
    modal.style.display = "block";
});

// Close modal
closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

// Live avatar preview
nameInput.addEventListener("input", () => {
    avatarPreview.textContent = nameInput.value ? nameInput.value.charAt(0).toUpperCase() : "?";
});

// Add profile from form
profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const role = roleInput.value.trim();

    if (!name || !role) {
        alert("Both Name and Role are required!");
        return;
    }

    const card = createProfileCard(name, role);
    cardContainer.appendChild(card);
    saveToStorage(name, role);

    profileForm.reset();
    avatarPreview.textContent = "?";
    modal.style.display = "none";
});
