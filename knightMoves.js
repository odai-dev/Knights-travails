import { getValidMoves } from './gameBoard.js';

export function knightMoves(start, end) {
  // Create the 8x8 visited grid 
  const visited = [];
  for (let i = 0; i < 8; i++) {
    visited[i] = [];
    for (let j = 0; j < 8; j++) {
      visited[i][j] = false;
    }
  }

  const queue = [];
  queue.push({ pos: start, path: [start] });
  visited[start[0]][start[1]] = true;

  while (queue.length > 0) {
    const current = queue.shift();
    const currentPos = current.pos;
    const currentPath = current.path;

    if (currentPos[0] === end[0] && currentPos[1] === end[1]) {
      return currentPath;
    }

    const nextMoves = getValidMoves(currentPos);
    
    for (let i = 0; i < nextMoves.length; i++) {
      const move = nextMoves[i];
      const x = move[0];
      const y = move[1];

      if (visited[x] !== undefined && visited[x][y] === false) {
        visited[x][y] = true;
        
        const newPath = [...currentPath, move];
        queue.push({ pos: move, path: newPath });
      }
    }
  }
}