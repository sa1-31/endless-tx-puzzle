let currentLevel = 1;
const totalLevels = 3;

function checkAnswer(button, isCorrect) {
  const feedback = document.getElementById('feedback');
  const title = document.getElementById('feedback-title');
  const text = document.getElementById('feedback-text');

  if(isCorrect) {
    title.innerText = "✅ Correct!";
    text.innerText = "You solved the issue! Gas limit is now sufficient.";
  } else {
    title.innerText = "❌ Incorrect!";
    text.innerText = "This won't fix the failure. Try again next level.";
  }

  feedback.classList.remove('hidden');
}

function nextLevel() {
  currentLevel++;
  const feedback = document.getElementById('feedback');
  const levelTitle = document.getElementById('level-title');
  const levelDesc = document.getElementById('level-desc');

  if(currentLevel === 2) {
    levelTitle.innerText = "Level 2: Nonce Mismatch";
    levelDesc.innerText = "Your transaction failed due to nonce mismatch. Choose the correct fix:";
  } else if(currentLevel === 3) {
    levelTitle.innerText = "Level 3: Network Congestion";
    levelDesc.innerText = "Transaction failed due to high network load. Choose the correct fix:";
  } else {
    levelTitle.innerText = "🏁 Puzzle Completed!";
    levelDesc.innerText = "You learned the main Endless pitfalls!";
    document.querySelector('.choices').style.display = 'none';
    feedback.querySelector('button').style.display = 'none';
  }

  feedback.classList.add('hidden');
}
