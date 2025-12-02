// Convert DFA to TM decider (TM-D).
// Simulate TM-D.
// Show tape configurations of a specific TM-D as it processes a short string.
// Run with: node DFAToTMD.js

const ALPHABET = ['a', 'b'];
const BLANK = '_'; // tape blank symbol (for TM)

// Helper: check if a DFA state index is accepting
function isAcceptingState(q, dfa) {
  for (let i = 0; i < dfa.acceptingStates.length; i++) {
    if (dfa.acceptingStates[i] === q) {
      return true;
    }
  }
  return false;
}

// Build a TM decider from a DFA
function convertDFAtoTM(dfa) {

  const tm = {
    states: [],        
    startState: '',    
    acceptState: 'q_accept',
    rejectState: 'q_reject',
    // transitions[stateName][symbol] = { nextState, write, move }
    transitions: {}   
  };

  // Add accept/reject states
  tm.states.push(tm.acceptState);
  tm.states.push(tm.rejectState);

  // Add DFA states as TM states: q0, q1, etc.
  for (let q = 0; q < dfa.numStates; q++) {
    const name = "q" + q;
    tm.states.push(name);
  }

  // Start state is DFA startState 
  // In our case, q0
  tm.startState = "q" + dfa.startState;

  // Create TM transitions for each DFA state q and each input symbol in {a,b}:
  for (let q = 0; q < dfa.numStates; q++) {
    const stateName = "q" + q;
    tm.transitions[stateName] = {};

    // [nextOnA, nextOnB]
    const nextStates = dfa.transitions[q]; 

    // For a ,b
    // If you get a or b, move right
    for (let symbolIndex = 0; symbolIndex < ALPHABET.length; symbolIndex++) {
      const sym = ALPHABET[symbolIndex];
      // δ_DFA(q, sym)
      const qNext = nextStates[symbolIndex];      
      // TM state
      const nextStateName = "q" + qNext;          

      // δ_TM(q, sym) = (qNext, sym, R)
      tm.transitions[stateName][sym] = {
        nextState: nextStateName,
        // do not change symbol
        write: sym, 
        // move right 
        move: 'R'   
      };
    }

    // On BLANK: decide accept or reject based on whether q is accepting
    tm.transitions[stateName][BLANK] = {
      nextState: isAcceptingState(q, dfa) ? tm.acceptState : tm.rejectState,
      write: BLANK,
      // stay
      move: 'S' 
    };
  }

  return tm;
}

// Simulate TM on an input string and print tape configs
function simulateTM(tm, input) {
  const maxSteps = 100;
  // Tape = input characters and a blank
  // eg. aba_
  const tape = input.split('');
  tape.push(BLANK);

  let head = 0;
  let state = tm.startState;
  let step = 0;

  console.log(' ');
  console.log('   TM Simulation');
  console.log(`Input: "${input}"`);
  console.log(`Start state: ${state}`);
  console.log(' ');

  // Sets up config for steps to fill
  // Tape and head
  function printConfiguration() {
    let tapeStr = '';
    for (let i = 0; i < tape.length; i++) {
      tapeStr += tape[i];
    }

    let headLine = '';
    for (let i = 0; i < tape.length; i++) {
      if (i === head) {
        headLine += '^';
      } else {
        headLine += ' ';
      }
    }

    console.log(`Step ${step}: state = ${state}`);
    console.log(`  tape: ${tapeStr}`);
    console.log(`        ${headLine}`);
    console.log(' ');
  }

  // Initial configuration
  printConfiguration();

  // Main simulation loop
  while (step < maxSteps) {
    // Halt if in accept or reject state
    if (state === tm.acceptState || state === tm.rejectState) {
      console.log(`Machine halted in state: ${state}`);
      if (state === tm.acceptState) {
        console.log('Result: ACCEPT');
      } else {
        console.log('Result: REJECT');
      }
      console.log('----------------------------');
      return;
    }

    // Read current symbol under head
    let currentSymbol = tape[head];
    if (currentSymbol === undefined) {
      currentSymbol = BLANK;
    }

    // If no transitions on current state, reject
    const stateTransitions = tm.transitions[state];
    if (!stateTransitions) {
      console.log(`No transitions for state ${state}. Machine halts.`);
      console.log('Result: REJECT (implicit)');
      console.log('----------------------------');
      return;
    }

    // If transitions have no actions associated, reject
    const action = stateTransitions[currentSymbol];
    if (!action) {
      console.log(`No transition for (state=${state}, symbol=${currentSymbol}). Machine halts.`);
      console.log('Result: REJECT (implicit)');
      console.log('----------------------------');
      return;
    }

    // δ_TM(state, currentSymbol) = (nextState, write, move)
    tape[head] = action.write;

    if (action.move === 'R') {
      head++;
      if (head >= tape.length) {
        tape.push(BLANK);
      }
    } else if (action.move === 'L') {
      head--;
      if (head < 0) {
        tape.unshift(BLANK);
        head = 0;
      }
    } else {
      // 'S' = stay put
    }

    state = action.nextState;
    step++;

    printConfiguration();
  }

  console.log('Max steps exceeded. Aborting simulation.');
  console.log('----------------------------');
}

// DFA that accepts strings with an even number of 'a's
const dfaEvenAs = {
  numStates: 2,
  alphabet: ['a', 'b'],
  // q0
  startState: 0,        
  acceptingStates: [0], 
  // transitions[state] = [nextOnA, nextOnB]
  transitions: [
    // For q0
    // [a -> 1, b -> 0]
    [1, 0],
    // For q1
    [0, 1]
  ]
};

// Convert DFA to equivalent TM decider
const tmEvenAs = convertDFAtoTM(dfaEvenAs);

// Example simulations
// even number of 'a' → ACCEPT
simulateTM(tmEvenAs, 'aba');  
// odd number of 'a' → REJECT
simulateTM(tmEvenAs, 'aaa');  
