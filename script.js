'use strict';

//SELECTING ELEMENT
const player1El = document.querySelector('.player--1');
const player0El = document.querySelector('.player--0');

const score0El = document.querySelector('#score--0');
const score1El = document.querySelector('#score--1');
const current0El = document.querySelector('#current--0');
const current1El = document.querySelector('#current--1');

const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

let scores, currentScore, activePlayer, playing;

const iNitialize = function () {
  //STARTING CONDITIONS
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  // REMOVE THE DICE
  diceEl.classList.add('hidden');

  //REMOVE THE SCORE
  score0El.textContent = 0;
  score1El.textContent = 0;

  //REMOVE THE CURRENT SCORES
  current0El.textContent = 0;
  current1El.textContent = 0;

  diceEl.classList.add('hidden');
  //REMOVE THE ACTIVE PLAYER & PLAYER WINNER
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');
};

iNitialize();

const switchplayer = function () {
  document.querySelector(`#current--${activePlayer}`).textContent = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  currentScore = 0;

  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

//THE ROLLING TDICE FUNCTIONALITY
btnRoll.addEventListener('click', function () {
  if (playing) {
    //1.GENERATING A RAMDOM DICE ROLL
    const dice = Math.trunc(Math.random() * 6) + 1;
    console.log(dice);

    //2.DIPLAY DICE
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;

    //3.AND THEN CHECK FOR A ROLLED 1
    if (dice !== 1) {
      //ADD THE DICE TO THE CURRENT SCORE
      currentScore += dice;
      document.querySelector(`#current--${activePlayer}`).textContent =
        currentScore;
    } else {
      // SWITCH TO NEXT PLAYER
      switchplayer();
    }
  }
});

btnHold.addEventListener('click', function () {
  if (playing) {
    //1. ADD CURRENT SCORE TO PLAYERS TOTAL SCORE
    scores[activePlayer] += currentScore;
    console.log(scores[activePlayer]);

    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];
    //2.CHECK IF PLAYERS SCORE IS >= 100
    if (scores[activePlayer] >= 100) {
      //FINISH THE GAME
      playing = false;
      diceEl.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--active');
    } else {
      //SWITCH TO NEXT PLAYER
      switchplayer();
    }
  }
});

btnNew.addEventListener('click', iNitialize);
