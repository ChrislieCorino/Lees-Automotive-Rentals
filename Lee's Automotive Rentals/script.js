
    const carDatabase = [
        { id: 1, name: "Mercedes-AMG GT Coupe", pricePerDay: 299, img: "images/merc.jpg", fuel: "V8 Biturbo", seats: 2 },
        { id: 2, name: "Ferrari SF90 Stradale", pricePerDay: 899, img: "images/ferrari.jpg", fuel: "Hybrid V8", seats: 2 },
        { id: 3, name: "BMW M4 Competition", pricePerDay: 249, img: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&h=400&fit=crop", fuel: "Straight-6", seats: 4 },
        { id: 4, name: "Porsche 911 Turbo S", pricePerDay: 429, img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&h=400&fit=crop", fuel: "Flat-6", seats: 4 },
        { id: 5, name: "Lamborghini Huracán", pricePerDay: 799, img: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=600&h=400&fit=crop", fuel: "V10", seats: 2 },
        { id: 6, name: "Audi R8 V10", pricePerDay: 649, img: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=600&h=400&fit=crop", fuel: "V10", seats: 2 },
        { id: 7, name: "Tesla Model S Plaid", pricePerDay: 259, img: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=600&h=400&fit=crop", fuel: "Electric", seats: 5 },
        { id: 8, name: "Chevrolet Corvette Z06", pricePerDay: 379, img: "images/chevrolet.jpg", fuel: "V8", seats: 2 },
        { id: 9, name: "Nissan GT-R", pricePerDay: 349, img: "images/nissan.jpg", fuel: "V6 Twin-Turbo", seats: 4 },
        { id: 10, name: "McLaren 720S", pricePerDay: 999, img: "images/mclaren.jpg", fuel: "V8", seats: 2 },
        { id: 11, name: "Rolls-Royce Ghost", pricePerDay: 1299, img: "images/rollsroyce.jpg", fuel: "V12", seats: 5 },
        { id: 12, name: "Lexus LC 500", pricePerDay: 399, img: "images/lexus.jpg", fuel: "V8", seats: 4 },
        { id: 13, name: "Ford Mustang GT", pricePerDay: 179, img: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=600&h=400&fit=crop", fuel: "V8", seats: 4 },
        { id: 14, name: "Bugatti Chiron", pricePerDay: 4999, img: "images/bugatti.jpg", fuel: "W16", seats: 2 },
        { id: 15, name: "Aston Martin DB11", pricePerDay: 749, img: "images/aston.jpg", fuel: "V8", seats: 4 },
        { id: 16, name: "Jaguar F-Type R", pricePerDay: 319, img: "images/jaguar.jpg", fuel: "V8", seats: 2 },
        { id: 17, name: "Bentley Continental GT", pricePerDay: 849, img: "images/bentley.jpg", fuel: "W12", seats: 4 },
        { id: 18, name: "Polestar 2", pricePerDay: 199, img: "https://images.unsplash.com/photo-1681642513373-39b0b6f4eeb2?w=600&h=400&fit=crop", fuel: "Electric", seats: 5 },
        { id: 19, name: "Maserati MC20", pricePerDay: 999, img: "images/maserati.jpg", fuel: "V6", seats: 2 },
        { id: 20, name: "Genesis G90", pricePerDay: 229, img: "images/g90.jpg", fuel: "V6", seats: 5 }
    ];

    // Helper: store data
    let selectedCar = null;

    // Render cars grid
    function renderCars() {
        const grid = document.getElementById('carGrid');
        if(!grid) return;
        grid.innerHTML = '';
        carDatabase.forEach(car => {
            const card = document.createElement('div');
            card.className = 'car-card';
            card.innerHTML = `
                <img class="car-img" src="${car.img}" alt="${car.name}" loading="lazy" onerror="this.src='https://placehold.co/600x400?text=Premium+Car'">
                <div class="car-info">
                    <div class="car-name">
                        ${car.name}
                        <span class="car-price">R${car.pricePerDay}<span style="font-size:0.7rem;">/day</span></span>
                    </div>
                    <div class="car-details">
                        <span><i class="fas fa-gas-pump"></i> ${car.fuel}</span>
                        <span><i class="fas fa-users"></i> ${car.seats} seats</span>
                    </div>
                    <button class="rent-btn" data-id="${car.id}"><i class="fas fa-key"></i> Rent Now</button>
                </div>
            `;
            grid.appendChild(card);
        });

        // attach rent events after rendering
        document.querySelectorAll('.rent-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const carId = parseInt(btn.getAttribute('data-id'));
                const car = carDatabase.find(c => c.id === carId);
                if(car) openRentModal(car);
            });
        });
    }

    // modal controls
    const rentModal = document.getElementById('rentModal');
    const receiptModal = document.getElementById('receiptModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalCarName = document.getElementById('modalCarName');
    const selectedCarIdInput = document.getElementById('selectedCarId');
    const rentalForm = document.getElementById('rentalForm');

    function openRentModal(car) {
        selectedCar = car;
        modalCarName.value = `${car.name} (R${car.pricePerDay}/day)`;
        selectedCarIdInput.value = car.id;
        // reset form fields
        document.getElementById('customerName').value = '';
        document.getElementById('customerEmail').value = '';
        document.getElementById('rentalDays').value = 2;
        rentModal.style.display = 'flex';
    }

    function closeRentModal() {
        rentModal.style.display = 'none';
    }

    // reciept generation
    function generateReceipt(car, customerName, customerEmail, days, paymentMethod, total) {
        const today = new Date();
        const receiptId = 'LAR-' + Math.floor(Math.random() * 1000000);
        const formattedDate = today.toLocaleString();
        return `
            <p><strong>Receipt ID:</strong> ${receiptId}</p>
            <p><strong>Date:</strong> ${formattedDate}</p>
            <p><strong>Rented from:</strong> Lee's Automotive Rentals</p>
            <hr>
            <p><strong>Customer:</strong> ${escapeHtml(customerName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(customerEmail)}</p>
            <p><strong>Vehicle:</strong> ${car.name}</p>
            <p><strong>Daily Rate:</strong> R${car.pricePerDay}</p>
            <p><strong>Rental Days:</strong> ${days}</p>
            <p><strong>Payment Method:</strong> ${paymentMethod}</p>
            <p><strong>Total Amount:</strong> <span style="font-size:1.5rem; font-weight:bold;">R${total}</span></p>
            <hr>
            <p><i class="fas fa-check-circle" style="color:green;"></i> Payment confirmed. Please present this receipt upon pickup.</p>
            <small>1738 Trap Ave, Sandton | 24/7 Support</small>
        `;
    }

    function escapeHtml(str) {
        if(!str) return '';
        return str.replace(/[&<>]/g, function(m) {
            if(m === '&') return '&amp;';
            if(m === '<') return '&lt;';
            if(m === '>') return '&gt;';
            return m;
        });
    }

    // handle rental submit
    rentalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const carId = parseInt(selectedCarIdInput.value);
        const car = carDatabase.find(c => c.id === carId);
        if(!car) {
            alert("Car not found, please try again.");
            return;
        }
        const customerName = document.getElementById('customerName').value.trim();
        const customerEmail = document.getElementById('customerEmail').value.trim();
        const rentalDays = parseInt(document.getElementById('rentalDays').value);
        const paymentMethod = document.getElementById('paymentMethod').value;

        if(!customerName || !customerEmail || rentalDays < 1) {
            alert("Please fill all fields correctly (name, email, days >=1).");
            return;
        }
        if(!customerEmail.includes('@')) {
            alert("Enter a valid email address.");
            return;
        }
        const total = car.pricePerDay * rentalDays;
        // show receipt
        const receiptContentDiv = document.getElementById('receiptContent');
        receiptContentDiv.innerHTML = generateReceipt(car, customerName, customerEmail, rentalDays, paymentMethod, total);
        // close rent modal and open receipt
        closeRentModal();
        receiptModal.style.display = 'flex';
    });

    // close receipt modal and print functionality
    document.getElementById('closeReceiptBtn')?.addEventListener('click', () => {
        receiptModal.style.display = 'none';
    });
    document.getElementById('printReceiptBtn')?.addEventListener('click', () => {
        const receiptHtml = document.getElementById('receiptContent').innerHTML;
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
            <head><title>Lee's Automotive Receipt</title><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css"><style>body{font-family:Inter, sans-serif; padding:2rem;} .receipt-card{max-width:500px; margin:auto;}</style></head>
            <body><div class="receipt-card"><div class="receipt-header"><h2>LEE'S AUTOMOTIVE</h2><p>Official Rental Receipt</p></div>${receiptHtml}<button style="margin-top:20px; padding:10px;" onclick="window.print();">Print</button></div></body>
            </html>
        `);
        printWindow.document.close();
    });

    // close modal when clicking outside or X
    closeModalBtn.onclick = closeRentModal;
    window.onclick = (e) => {
        if(e.target === rentModal) closeRentModal();
        if(e.target === receiptModal) receiptModal.style.display = 'none';
    }

    // Additional: dummy contact smooth and initial load
    window.addEventListener('DOMContentLoaded', () => {
        renderCars();
        // preload any missing image fallback
    });