/**
 * Countdown Timer Script
 * This standalone script handles the countdown functionality
 */

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get current date
    const currentDate = new Date();
    
    // Create event date: current date + 3 days, 11 hours, 11 minutes, 30 seconds
    const eventDate = new Date(currentDate);
    eventDate.setDate(eventDate.getDate() + 3); // Add 3 days
    eventDate.setHours(eventDate.getHours() + 11); // Add 11 hours
    eventDate.setMinutes(eventDate.getMinutes() + 11); // Add 11 minutes
    eventDate.setSeconds(eventDate.getSeconds() + 30); // Add 30 seconds
    
    // Get the countdown elements
    const daysElement = document.getElementById('days');
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');
    
    // For debugging
    console.log('Countdown script loaded');
    console.log('Current date:', currentDate);
    console.log('Event date:', eventDate);
    console.log('Time difference:', eventDate.getTime() - currentDate.getTime(), 'ms');
    console.log('Elements found:', {
        days: !!daysElement,
        hours: !!hoursElement,
        minutes: !!minutesElement,
        seconds: !!secondsElement
    });
    
    // Function to update the countdown
    function updateCountdown() {
        // Get current time
        const now = new Date().getTime();
        
        // Calculate the time difference
        const timeRemaining = eventDate.getTime() - now;
        
        // If event date has passed, display all zeros
        if (timeRemaining <= 0) {
            daysElement.textContent = '00';
            hoursElement.textContent = '00';
            minutesElement.textContent = '00';
            secondsElement.textContent = '00';
            return;
        }
        
        // Calculate time units
        const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
        
        // Add leading zeros and update the elements
        daysElement.textContent = days.toString().padStart(2, '0');
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
    }
    
    // Check if all elements exist
    if (daysElement && hoursElement && minutesElement && secondsElement) {
        // Update immediately
        updateCountdown();
        
        // Then update every second
        setInterval(updateCountdown, 1000);
    } else {
        console.error('One or more countdown elements not found');
    }
}); 