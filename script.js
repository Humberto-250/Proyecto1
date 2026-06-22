// Inicializar los iconos vectoriales de Lucide
lucide.createIcons();

// --- CONTROL DEL MENÚ MÓVIL ---
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});


// --- LÓGICA DEL CALENDARIO DE CITAS ---
const dateInput = document.getElementById('calendar-date-input');
const slotsContainer = document.getElementById('time-slots-container');

// Forzar la fecha mínima de selección al día en curso
const todayDate = new Date().toISOString().split('T')[0];
dateInput.value = todayDate;
dateInput.min = todayDate;

// Bloques horarios de atención (9:00 AM a 7:00 PM)
const clubHours = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM",
    "05:00 PM", "06:00 PM"
];

let selectedHour = null;

// Renderizar de forma interactiva los bloques de tiempo
function renderTimeSlots() {
    slotsContainer.innerHTML = '';
    
    clubHours.forEach(hour => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'py-3 px-4 text-xs font-semibold rounded-xl border border-contrast bg-gray-50 hover:bg-rose-50 hover:border-rose-300 transition-all text-center';
        button.innerText = hour;
        
        if (selectedHour === hour) {
            button.classList.remove('bg-gray-50', 'border-contrast');
            button.classList.add('bg-rose-400', 'text-white', 'border-rose-400');
        }

        button.addEventListener('click', () => {
            selectedHour = hour;
            renderTimeSlots();
        });

        slotsContainer.appendChild(button);
    });
}

renderTimeSlots();

dateInput.addEventListener('change', () => {
    selectedHour = null;
    renderTimeSlots();
});


// --- PROCESAMIENTO DEL FORMULARIO Y MODAL ---
const btnSubmitBooking = document.getElementById('btn-submit-booking');
const successModal = document.getElementById('success-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalSummaryText = document.getElementById('modal-summary-text');
const btnModalWhatsapp = document.getElementById('btn-modal-whatsapp');

btnSubmitBooking.addEventListener('click', () => {
    const chosenDate = dateInput.value;
    const studentName = document.getElementById('sched-name').value.trim();
    const studentLevel = document.getElementById('sched-level').value;

    // Validaciones preventivas estructuradas
    if (!chosenDate) return displayError("Selecciona una fecha válida.");
    if (!selectedHour) return displayError("Selecciona una hora para tu examen.");
    if (!studentName) return displayError("Por favor introduce tu nombre.");
    if (!studentLevel) return displayError("Selecciona tu nivel o etapa escolar.");

    const formattedDate = new Date(chosenDate).toLocaleDateString('es-ES', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    modalSummaryText.innerHTML = `Hola <strong>${studentName}</strong>, tu cita tentativa quedó para el <strong>${formattedDate}</strong> a las <strong>${selectedHour}</strong> (${studentLevel}).`;

    // Generar enlace directo de confirmación hacia WhatsApp con texto predefinido
    const encodedMsg = encodeURIComponent(`¡Hola! Registré mi cita para examen de diagnóstico gratis en Pink English Club.\nNombre: ${studentName}\nNivel: ${studentLevel}\nFecha: ${formattedDate} a las ${selectedHour}.`);
    btnModalWhatsapp.href = `https://wa.me/528341036565?text=${encodedMsg}`;
    btnModalWhatsapp.classList.remove('hidden');

    successModal.classList.remove('hidden');
});

closeModalBtn.addEventListener('click', () => {
    successModal.classList.add('hidden');
});

function displayError(msg) {
    modalSummaryText.innerHTML = `<span class="text-rose-600 font-bold">⚠️ Datos incompletos:</span><br>${msg}`;
    btnModalWhatsapp.classList.add('hidden');
    successModal.classList.remove('hidden');
}