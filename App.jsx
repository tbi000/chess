import React, { useEffect, useState } from 'react'
import { Chess } from 'chess.js'

/*
 Pokémon logical mapping (FireRed-themed):
 King   -> Charizard (id 6)
 Queen  -> Mewtwo    (id 150)
 Rook   -> Onix      (id 95)
 Bishop -> Alakazam  (id 65)
 Knight -> Rapidash  (id 78)
 Pawn   -> Charmander(id 4)

 Sprites are loaded from PokeAPI's sprite repo (raw.githubusercontent.com).
*/

const POKEMON_MAP = {
  p: 4,
  r: 95,
  n: 78,
  b: 65,
  q: 150,
  k: 6
}

const spriteUrl = (id, side='w') => {
  if(side === 'w') return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/back/${id}.png`
}

export default function App(){
  const [game] = useState(() => new Chess())
  const [selected, setSelected] = useState(null)
  const [highlights, setHighlights] = useState([])
  const [history, setHistory] = useState([])

  useEffect(()=> {
    setHistory(game.history())
  },[])

  function renderSquareCoord(r,c){
    const file = 'abcdefgh'[c]
    const rank = 8 - r
    return file + rank
  }

  function onSquareClick(coord){
    const piece = game.get(coord)
    if(selected){
      const move = game.move({ from: selected, to: coord, promotion:'q' })
      if(move){
        setSelected(null)
        setHighlights([])
        setHistory(game.history())
        setDummy(d => d+1)
      } else {
        if(piece && piece.color === game.turn()){
          selectSquare(coord)
        } else {
          setSelected(null)
          setHighlights([])
        }
      }
      return
    }
    if(piece && piece.color === game.turn()){
      selectSquare(coord)
    }
  }

  function selectSquare(coord){
    setSelected(coord)
    const moves = game.moves({ square: coord, verbose: true })
    setHighlights(moves.map(m=>m.to))
  }

  function reset(){
    game.reset()
    setSelected(null)
    setHighlights([])
    setHistory(game.history())
    setDummy(d => d+1)
  }

  function undo(){
    game.undo()
    setSelected(null)
    setHighlights([])
    setHistory(game.history())
    setDummy(d => d+1)
  }

  const [dummy,setDummy] = useState(0) // used to rerender

  function makeStatus(){
    if(game.in_checkmate()) return `Checkmate — ${game.turn() === 'w' ? 'Black' : 'White'} wins`
    if(game.in_draw()) return 'Draw'
    if(game.in_check()) return `${game.turn() === 'w' ? 'White' : 'Black'} to move — Check`
    return `${game.turn() === 'w' ? 'White' : 'Black'} to move`
  }

  return (
    <div className="app" style={{paddingTop:20, paddingBottom:20}}>
      <div className="board-wrap" aria-label="Pokemon chess board container">
        <h1 className="title">Pokémon Chess — FireRed</h1>
        <p className="subtitle">Premium FireRed theme • Click / tap to move • Promo → Mewtwo</p>

        <div className="board" role="grid" aria-label="Chess board">
          {Array.from({length:8}).map((_,r) =>
            Array.from({length:8}).map((__,c) => {
              const coord = renderSquareCoord(r,c)
              const piece = game.get(coord)
              const isLight = (r+c)%2===0
              const cls = 'sq ' + (isLight ? 'light' : 'dark') + (highlights.includes(coord) ? ' highlight' : '') + (selected===coord ? ' selected' : '')
              return (
                <div key={coord} className={cls} data-coord={coord} onClick={() => onSquareClick(coord)}>
                  {piece && (
                    <img src={spriteUrl(POKEMON_MAP[piece.type], piece.color==='w'?'w':'b')} className="piece" alt={piece.type} draggable={false} />
                  )}
                </div>
              )
            })
          )}
        </div>

        <div className="controls">
          <button onClick={reset}>Reset</button>
          <button onClick={undo}>Undo</button>
          <div style={{marginLeft:'auto', color:'#fffde7', fontWeight:700}}>{makeStatus()}</div>
        </div>
      </div>

      <aside className="side-panel">
        <h3 style={{marginTop:0, color:'#ffd27a'}}>Info & Controls</h3>
        <ol>
          <li>Tap a piece (side to move), then tap a highlighted square.</li>
          <li>Promotion auto → Mewtwo; you can modify code later for choice.</li>
          <li>Works on iOS Safari & mobile Chrome — add to Home Screen for app feel.</li>
        </ol>

        <h4 style={{marginTop:12}}>Move history</h4>
        <div className="moves">{history.join('  ')}</div>

        <div style={{marginTop:12}}>
          <strong>Pokémon mapping</strong>
          <ul className="mapping">
            <li>King — Charizard</li>
            <li>Queen — Mewtwo</li>
            <li>Rook — Onix</li>
            <li>Bishop — Alakazam</li>
            <li>Knight — Rapidash</li>
            <li>Pawn — Charmander</li>
          </ul>
        </div>

        <div className="hint">Tip: On iPhone, open Safari → Share → "Add to Home Screen" for full-screen app experience.</div>
      </aside>
    </div>
)
}
