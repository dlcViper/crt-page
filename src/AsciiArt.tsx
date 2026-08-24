// Real rotating ASCII art. Picks one piece per local day, deterministically
// (same art all day, changes at local midnight). No external assets.
const ARTS: string[] = [
  // 1 — terminal cat
  `   /\\_/\\
  ( o.o )
   > ^ <
  /|   |\\
 ( |   | )`,
  // 2 — floppy disk
  ` ___________
|           |
|  [======] |
|  [======] |
|___________|
  \\_______/`,
  // 3 — retro sun
  `   \\|/   \\|/
  --o---o--
   /|\\   /|\\
  < R E T R O >`,
  // 4 — happy block
  ` +-------+
 | ^   ^ |
 |   >   |
 |  ---  |
 +-------+`,
  // 5 — arrow
  `>======>
 //  //
//  //
\\\\  \\\\
 \\\\======>`,
  // 6 — cassette
  ` _______________
 |  _   _   ___  |
 | |_| |_| |___| |
 |  o       o    |
 |_______________|
  \\_________===/`,
  // 7 — ghost
  `   .-.\"\"\"\"\"-.
  /         \\
 |  .     .  |
 |    ^__^    |
  \\_________/`,
  // 8 — signal
  `   (_)
  _[_]_
  |\\_/|
  (_|_)
  _/ \\_
 |__|__|`,
]

function indexForDate(d: Date): number {
  const localMidnight = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const dayNumber = Math.floor(localMidnight / 86400000)
  return ((dayNumber % ARTS.length) + ARTS.length) % ARTS.length
}

export function AsciiArt() {
  const art = ARTS[indexForDate(new Date())]
  return (
    <div className="info-block ascii-art">
      <div className="info-label">ASCII</div>
      <pre className="ascii-box">{art}</pre>
    </div>
  )
}
