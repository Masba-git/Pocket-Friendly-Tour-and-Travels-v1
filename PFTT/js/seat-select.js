document.addEventListener('DOMContentLoaded', function() {
    const seatsGrid = document.getElementById('seats-grid');
    const bookingSummary = document.getElementById('booking-summary');
    const packageSelect = document.getElementById('tour-package');
    
    if (!seatsGrid) return;
    
    // Generate seats
    for (let i = 1; i <= 40; i++) {
        const seat = document.createElement('div');
        seat.className = 'seat';
        seat.textContent = i;
        seat.setAttribute('data-seat', i);
        
        // Randomly book some seats for demo
        if (Math.random() > 0.7) {
            seat.classList.add('booked');
        }
        
        seatsGrid.appendChild(seat);
    }
    
    // Seat selection
    let selectedSeats = [];
    
    seatsGrid.addEventListener('click', function(e) {
        if (e.target.classList.contains('seat') && !e.target.classList.contains('booked')) {
            const seatNumber = e.target.getAttribute('data-seat');
            
            if (e.target.classList.contains('selected')) {
                // Deselect seat
                e.target.classList.remove('selected');
                selectedSeats = selectedSeats.filter(seat => seat !== seatNumber);
            } else {
                // Select seat
                e.target.classList.add('selected');
                selectedSeats.push(seatNumber);
            }
            
            updateBookingSummary();
        }
    });
    
    // Update booking summary
    function updateBookingSummary() {
        if (selectedSeats.length > 0) {
            const selectedOption = packageSelect.options[packageSelect.selectedIndex];
            const packageName = selectedOption.text.split(' (')[0];
            const packagePrice = parseInt(selectedOption.getAttribute('data-price'));
            
            // Calculate total
            const totalPerPerson = packagePrice;
            const totalAmount = totalPerPerson * selectedSeats.length;
            
            // Update summary
            document.getElementById('summary-package').textContent = `Package: ${packageName}`;
            document.getElementById('summary-price').textContent = `Price per person: ৳${totalPerPerson.toLocaleString()}`;
            document.getElementById('summary-seats').textContent = `Selected Seats: ${selectedSeats.join(', ')}`;
            document.getElementById('summary-total').textContent = `Total Amount: ৳${totalAmount.toLocaleString()}`;
            document.getElementById('full-payment').textContent = totalAmount.toLocaleString();
            document.getElementById('advance-payment').textContent = Math.floor(totalAmount / 2).toLocaleString();
            
            // Show summary
            bookingSummary.style.display = 'block';
            
            // Scroll to summary
            setTimeout(() => {
                bookingSummary.scrollIntoView({ behavior: 'smooth' });
            }, 500);
        } else {
            bookingSummary.style.display = 'none';
        }
    }
    
    // Booking form submission
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const requests = document.getElementById('special-requests').value;
            const paymentOption = document.querySelector('input[name="payment"]:checked').value;
            
            // Generate random booking reference
            const bookingRef = Math.floor(100000 + Math.random() * 900000);
            
            // Show confirmation modal
            const modal = document.getElementById('confirmation-modal');
            const message = `Thank you ${name}, your booking for ${selectedSeats.length} seat(s) has been confirmed. ${
                paymentOption === 'advance' ? '50% advance payment' : 'Full payment'
            } is required. We've sent the details to ${email}.`;
            
            document.getElementById('confirmation-message').textContent = message;
            document.getElementById('booking-ref').textContent = bookingRef;
            modal.style.display = 'flex';
            
            // Close modal
            document.querySelector('.close-modal').addEventListener('click', function() {
                modal.style.display = 'none';
            });
            
            // Reset form
            bookingForm.reset();
            selectedSeats = [];
            document.querySelectorAll('.seat.selected').forEach(seat => {
                seat.classList.remove('selected');
                seat.classList.add('booked');
            });
            bookingSummary.style.display = 'none';
            packageSelect.selectedIndex = 0;
            document.getElementById('package-details').style.display = 'none';
            document.getElementById('seat-selection').style.display = 'none';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        const modal = document.getElementById('confirmation-modal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
});