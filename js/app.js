const slider = document.querySelector('.Slider');
const cards = document.querySelectorAll('.Card');
const cardWidth = cards[0].offsetWidth + 36; // Card width + gap
const visibleCards = 4; // Number of visible cards
let currentIndex = 0;

// Moves to the next set of cards
function Next() {
  const maxIndex = cards.length - visibleCards;
  if (currentIndex < maxIndex) {
    currentIndex++;
  } else {
    currentIndex = 0; // Reset to the first card
  }
  updateSlider();
}

// Moves to the previous set of cards
function Previous() {
  const maxIndex = cards.length - visibleCards;
  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = maxIndex; // Go to last set of cards
  }
  updateSlider();
}

// Updates the slider position
function updateSlider() {
  slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}



