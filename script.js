function goToThankYou(event) {
  event.preventDefault();
  document.getElementById('loginPage').style.display = 'none';
  document.getElementById('thankYouPage').style.display = 'block';
}
