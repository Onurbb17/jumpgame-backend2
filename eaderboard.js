function getLeaderboard() {
  const data = localStorage.getItem('jumpgame_leaderboard');
  return data ? JSON.parse(data) : [];
}

function setLeaderboard(entries) {
  localStorage.setItem('jumpgame_leaderboard', JSON.stringify(entries));
}

function addToLeaderboard(score) {
  let leaderboard = getLeaderboard();
  leaderboard.push({ score: score, date: new Date().toLocaleString() });
  leaderboard.sort((a,b) => b.score - a.score);
  leaderboard = leaderboard.slice(0, 10); // İlk 10 skor
  setLeaderboard(leaderboard);
  renderLeaderboard();
}

function renderLeaderboard() {
  const leaderboard = getLeaderboard();
  const lbElem = document.getElementById('leaderboard');
  lbElem.innerHTML = '';
  leaderboard.forEach((entry, idx) => {
    const li = document.createElement('li');
    li.innerHTML = `<span>${idx+1}. ${entry.score}</span> <small>${entry.date}</small>`;
    lbElem.appendChild(li);
  });
}

renderLeaderboard();