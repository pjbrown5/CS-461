// Validate DFA. Return 1 if valid, 0 otherwise.
// Print examples of both valid and invalid cases.
// Run with: node ValidateDFA.js

const ALPHABET = ['a', 'b'];

// Check that the DFA is valid
function validateDFA(dfa) {

  // 1. Check numStates
  if (!Number.isInteger(dfa.numStates) || dfa.numStates <= 0) {
    return 0;
  }
  const n = dfa.numStates;

  // 2. Check alphabet = ['a','b']
  if (!Array.isArray(dfa.alphabet)) return 0;
  if (dfa.alphabet.length !== ALPHABET.length) return 0;
  for (let i = 0; i < ALPHABET.length; i++) {
    if (dfa.alphabet[i] !== ALPHABET[i]) return 0;
  }

  // 3. Check startState
  if (!Number.isInteger(dfa.startState)) return 0;
  if (dfa.startState < 0 || dfa.startState >= n) return 0;

  // 4. Check acceptingStates (valid indices + no duplicates)
  if (!Array.isArray(dfa.acceptingStates)) return 0;

  const seen = {};
  for (let i = 0; i < dfa.acceptingStates.length; i++) {
    const q = dfa.acceptingStates[i];
    if (!Number.isInteger(q)) return 0;
    if (q < 0 || q >= n) return 0;
    if (seen[q]) return 0; // duplicate
    seen[q] = true;
  }

  // 5. Check transitions
  if (!Array.isArray(dfa.transitions)) return 0;
  if (dfa.transitions.length !== n) return 0;

  for (let q = 0; q < n; q++) {
    const row = dfa.transitions[q];

    // transition row MUST be an array of length 2
    if (!Array.isArray(row)) return 0;
    if (row.length !== ALPHABET.length) return 0;

    // Each next-state must be valid
    for (let i = 0; i < ALPHABET.length; i++) {
      const next = row[i];
      if (!Number.isInteger(next)) return 0;
      if (next < 0 || next >= n) return 0;
    }
  }

  // Passed all checks → VALID
  return 1;
}

// Print the DFA in readable format
function printDFA(label, dfa) {
  console.log(`\n${label}`);
  console.log(`  numStates: ${dfa.numStates}`);
  console.log(`  alphabet: {a, b}`);
  console.log(`  startState: q${dfa.startState}`);

  let acceptingStrings = [];
  for (let i = 0; i < dfa.acceptingStates.length; i++) {
    acceptingStrings.push("q" + dfa.acceptingStates[i]);
  }
  console.log(`  acceptingStates: { ${acceptingStrings.join(', ')} }`);

  console.log('  transitions:');
  for (let q = 0; q < dfa.numStates; q++) {
    const row = dfa.transitions[q]; 
    console.log(`    from q${q}:  a → q${row[0]},  b → q${row[1]}`);
  }

  const valid = validateDFA(dfa);
  console.log(`  VALID? ${valid}`);
  console.log('--------------------------------------------------');
}

//Example DFAs
// VALID: simple DFA that loops on a, moves to accepting on b
const dfaValid1 = {
  numStates: 2,
  alphabet: ['a', 'b'],
  startState: 0,
  acceptingStates: [1],
  transitions: [
    // q0
    // a -> 0, b -> 1
    [0, 1], 
    //q1
    // a -> 1, b -> 1
    [1, 1]  
  ]
};

// INVALID: bad transition array (row too short)
const dfaInvalid1 = {
  numStates: 2,
  alphabet: ['a', 'b'],
  startState: 0,
  acceptingStates: [1],
  transitions: [
    // INVALID: needs two entries
    [1],     
    [0, 1]
  ]
};

// INVALID: start state out of range
const dfaInvalid2 = {
  numStates: 3,
  alphabet: ['a', 'b'],
  // INVALID
  startState: 3,  
  acceptingStates: [0],
  transitions: [
    [1, 2],
    [2, 0],
    [0, 1]
  ]
};

// INVALID: accepting state index out of range
const dfaInvalid3 = {
  numStates: 2,
  alphabet: ['a', 'b'],
  startState: 0,
  // INVALID
  acceptingStates: [2], 
  transitions: [
    [1, 0],
    [1, 0]
  ]
};

// VALID: three-state DFA with all transitions complete
const dfaValid2 = {
  numStates: 3,
  alphabet: ['a', 'b'],
  startState: 1,
  acceptingStates: [0, 2],
  transitions: [
    [1, 2], // q0
    [2, 0], // q1
    [1, 1]  // q2
  ]
};

printDFA('Example 1: VALID DFA', dfaValid1);
printDFA('Example 2: INVALID (transition row wrong length)', dfaInvalid1);
printDFA('Example 3: INVALID (start state out of range)', dfaInvalid2);
printDFA('Example 4: INVALID (accepting state out of range)', dfaInvalid3);
printDFA('Example 5: VALID DFA', dfaValid2);
