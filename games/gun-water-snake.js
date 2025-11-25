// games/gun-water-snake.js
window.games = window.games || {};
window.games['gun-water-snake'] = (function(){
  const title = 'Gun - Water - Snake (10 rounds)';
  let root, state = {};
  const choices = ['Gun','Water','Snake'];

  function decide(a,b){
    if(a===b) return 'draw';
    if(a==='Gun' && b==='Snake') return 'a';
    if(a==='Snake' && b==='Water') return 'a';
    if(a==='Water' && b==='Gun') return 'a';
    return 'b';
  }

  function render(){
    root.innerHTML = '';
    const info = document.createElement('div');
    info.className = 'card';
    info.innerHTML = `<p>Round ${state.round} / 10</p>
      <p>Score - Player1: ${state.p1} | Player2: ${state.p2}</p>`;
    root.appendChild(info);

    const controls = document.createElement('div');
    controls.className = 'controls';
    choices.forEach(ch=>{
      const b = document.createElement('button');
      b.textContent = ch;
      b.onclick = () => playerChoose(ch);
      controls.appendChild(b);
    });
    root.appendChild(controls);

    const log = document.createElement('div');
    log.className = 'card';
    log.id = 'gwsLog';
    log.innerHTML = `<p>${state.last || 'Make Player1 choice (Player2 is random)'}</p>`;
    root.appendChild(log);
  }

  function playerChoose(p1Choice){
    const p2Choice = choices[Math.floor(Math.random()*3)];
    const res = decide(p1Choice,p2Choice);
    let msg;
    if(res==='draw') msg = `Draw: both chose ${p1Choice}`;
    else if(res==='a'){ state.p1++; msg = `Player1 (${p1Choice}) beats Player2 (${p2Choice})`; }
    else { state.p2++; msg = `Player2 (${p2Choice}) beats Player1 (${p1Choice})`; }

    state.last = msg;
    state.round++;
    if(state.round>10) finish();
    render();
  }

  function finish(){
    const final = document.createElement('div');
    final.className = 'card';
    let winner = 'Draw';
    if(state.p1>state.p2) winner='Player1';
    else if(state.p2>state.p1) winner='Player2';
    final.innerHTML = `<h3>Game Over</h3>
      <p>Final score: Player1 ${state.p1} - Player2 ${state.p2}</p>
      <p>Winner: <strong>${winner}</strong></p>
      <button id="restart">Play Again</button>`;
    root.appendChild(final);
    document.getElementById('restart').onclick = initState;
    // disable controls by overriding click to no-op
    Array.from(root.querySelectorAll('.controls button')).forEach(b=>b.onclick = ()=>{});
  }

  function initState(){
    state = {round:1,p1:0,p2:0,last:''};
    render();
  }

  function init(container){
    root = container;
    initState();
  }
  function destroy(){ if(root) root.innerHTML=''; }

  return { init, destroy, title };
})();
