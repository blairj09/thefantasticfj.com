// The Fantastic FJ: a little bit of magic for every page.

// 1. Keep the year in the footer up to date.
document.querySelectorAll('.year').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// 2. Sparkles wherever you click or tap.
var sparkleShapes = ['✨', '⭐', '🌟', '💫'];
document.addEventListener('click', function (event) {
  for (var i = 0; i < 6; i++) {
    var s = document.createElement('span');
    s.className = 'sparkle';
    s.textContent = sparkleShapes[Math.floor(Math.random() * sparkleShapes.length)];
    s.style.left = (event.clientX - 10) + 'px';
    s.style.top = (event.clientY - 10) + 'px';
    var angle = Math.random() * Math.PI * 2;
    var distance = 40 + Math.random() * 50;
    s.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
    s.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
    document.body.appendChild(s);
    setTimeout(function (el) { el.remove(); }, 900, s);
  }
});

// 3. The "Read Your Mind" card trick on the home page.
//    Every card in the second row is different from the first row,
//    so whichever card you picked will always be gone. Shh!
var trickButton = document.getElementById('trick-button');
if (trickButton) {
  var firstCards  = ['K♠', 'Q♥', 'J♣', 'K♦', 'Q♠', 'J♥'];
  var secondCards = ['K♣', 'Q♦', 'J♠', 'K♥', 'Q♣'];
  var cardRow = document.getElementById('mind-cards');
  var reveal = document.getElementById('reveal');
  var step = 0;

  function showCards(cards) {
    cardRow.innerHTML = '';
    cards.forEach(function (card) {
      var span = document.createElement('span');
      span.textContent = card;
      if (card.indexOf('♥') > -1 || card.indexOf('♦') > -1) span.className = 'red-suit';
      cardRow.appendChild(span);
    });
  }

  showCards(firstCards);

  trickButton.addEventListener('click', function () {
    if (step === 0) {
      showCards(secondCards);
      reveal.textContent = '🎩 Abracadabra! Your card has vanished!';
      trickButton.textContent = 'Try again';
      step = 1;
    } else {
      showCards(firstCards);
      reveal.textContent = '';
      trickButton.textContent = '🪄 Abracadabra!';
      step = 0;
    }
  });
}
