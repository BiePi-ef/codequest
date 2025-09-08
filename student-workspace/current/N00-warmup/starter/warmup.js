/**
 * N00: System Check & Warm-up
 * Your first CodeQuest challenge!
 */

/**
 * Returns environment information
 * @returns {Object} Environment details with node version, platform, and ready status
 */
function getEnvironment() {
  // TODO: Return an object with:
  // - node: process.version (Node.js version)
  // - platform: process.platform (OS platform)
  // - ready: true if node version >= 16
  return {
    node: process.version,
    platform: process.platform,
    ready: true
  };
  // Your code here
}

/**
 * Creates a welcome message
 * @param {string} name - The name to welcome
 * @returns {string} Welcome message
 */
function warmUp(name = 'Adventurer') {
  // TODO: Return "Welcome [name] to CodeQuest!"
  return `Welcome ${name} to CodeQuest!`;
  // Your code here
}

/**
 * ==============================
 * Extra: 20 Warm-up mini-défis
 * ==============================
 * 5 simples, 5 faciles, 5 moyens, 5 complexes.
 */

// Simples
function greetUpper(name) {
  // TODO: Retourner un message en UPPERCASE: `HELLO, ${name}!`
  return `HELLO, ${name}!`
}

function reverseString(s) {
  // TODO: Retourner la chaîne inversée
  return s.reverse()
}

function repeatString(s, n) {
  // TODO: Répéter s n fois (n>=0) sans effets de bord  
  if (n === 0) {
    return 1
  }
  else {
    return repeatString(s, n-1)
  }
}

function parseSemver(version) {
  // TODO: Retourner { major, minor, patch } depuis 'v16.14.2' ou '16.14.2'

  // what does that mean ?
}

function isNodeGte(required) {
  // TODO: Retourner true si process.version >= required (ex: '16.0.0') sans effets de bord

  // what does that mean ?
}

// Faciles
function sumRange(n) {
  // TODO: Somme 1..n (n>=1)
  let result = 0;
  for (i=0; i<=n; i++){
    result += i
  }
  return result
}

function factorial(n) {
  // TODO: Factorielle de n (0! = 1)
  let result = 0;
  for (i=0; i<=n; i++){
    if (result === 0) {
      result = 1
    }
    else {
      result *= i
    }
  }
  return result
}

function isPrime(n) {
  // TODO: Tester primalité (n entier >= 0)
  let threshold = (n%2 === 0) ? n/2 : parseInt(n/2) + 1
  for (i=2; i<=(n/2); i++) {
    if (n%i === 0) {
      return true
    }
  }
  return false
}

function toKebab(str) {
  // TODO: Convertir 'Hello World_test' → 'hello-world-test'
  const kebabCase = str
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/[\s_]+/g, '-')
    .toLowerCase();
  return kebabCase
}

// Moyens
function range(start, end, step = 1) {
  // TODO: Retourner un tableau [start, start+step, ..., <= end]
}

function uniqueSorted(arr) {
  // TODO: Retourner valeurs uniques triées (asc)
}

function chunkArray(arr, size) {
  // TODO: Retourner un tableau de sous-tableaux de taille size
}

function median(arr) {
  // TODO: Retourner la médiane (tableau non vide)
}


// Don't forget to export your functions!
module.exports = {
  getEnvironment,
  warmUp,
  // extras
  greetUpper,
  reverseString,
  repeatString,
  parseSemver,
  isNodeGte,
  sumRange,
  factorial,
  isPrime,
  toKebab,
  range,
  uniqueSorted,
  chunkArray,
  median,
};