let userName = '';

function nextStep(step) {
    const allSteps = document.querySelectorAll('.step');
    allSteps.forEach(s => s.classList.remove('active'));
    
    if(step === 2) {
        userName = document.getElementById('nameInput').value.trim();
        if(userName === '') { 
            alert('Please enter your name!'); 
            return; 
        }
        document.getElementById('welcomeName').innerText = `Hello ${userName}!`;
    }
    
    if(step === 3) {
        document.getElementById('finalName').innerText = `Dear ${userName}`;
        document.getElementById('giftMessage').innerText = `${userName}, Long Life & Happiness!`;
    }
    
    document.getElementById('step' + step).classList.add('active');
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('nameInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') { nextStep(2); }
    });
});