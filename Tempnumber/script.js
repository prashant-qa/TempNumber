let tempNumber = '';
let otp = '';

function generateNumber() {
  tempNumber = '9' + Math.floor(100000000 + Math.random() * 900000000);
  document.getElementById('number-display').textContent = `Your Temp Number: ${tempNumber}`;

  // Simulate OTP after 5 seconds
  setTimeout(() => {
    otp = Math.floor(100000 + Math.random() * 900000);
  }, 5000);
}

function checkNumberForOTP() {
  const entered = document.getElementById('entered-number').value;
  if (entered === tempNumber) {
    document.getElementById('otp-section').style.display = 'block';
    document.getElementById('otp-display').textContent = `Your OTP: ${otp}`;
  } else {
    document.getElementById('otp-section').style.display = 'block';
    document.getElementById('otp-display').textContent = 'Invalid number or OTP not received yet!';
  }
}
