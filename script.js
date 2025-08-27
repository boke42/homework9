

document.addEventListener('DOMContentLoaded', () => {
  const tz = document.getElementById('tz');
  const checkBtn = document.getElementById('checkBtn');

checkBtn.addEventListener('click', () => {
    console.log(tz.value.trim());
  });
  
const trueTz = '123456789';  

checkBtn.addEventListener('click', () => {
  const val = tz.value.trim();          
  if (val === trueTz) {
    alert('תעודת הזהות תקינה');
  } else {
    alert('תעודת הזהות לא תקינה');
  }
});
const num = document.getElementById('primeInput');
const primeBtn = document.getElementById('primeBtn');
primeBtn.addEventListener('click', () => {
  const n = Number(num.value);
  console.log(isPrime(n))
});
function isPrime(n) {
  if (n <= 0) return false; 
  if (n ===1) return true;
  if (n ===2) return true;
  if (n % 2 === 0 || n % 3 === 0) return false;

  for (let i = 2; i <= n -1 ; i++) {
 if (n % i === 0) return false; 
  }
  return true; 
}

const inputEl = document.getElementById('stringInput');
const btn = document.getElementById('stringBtn');


function addSpaceIfCapital(str) {
  let result = '';
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (i > 0 && char >= 'A' && char <= 'Z') { 
    result += ' ';
    }
    result += char;
  }
  return result;
}

btn.addEventListener('click', () => {
  const val = inputEl.value;         
  const out = addSpaceIfCapital(val); 
  console.log(out);                  
});



const bigStringInput = document.getElementById('bigStringInput');
const smallStringInput = document.getElementById('smallStringInput');
const countBtn = document.getElementById('countBtn');

function countOccurrences(bigStr, smallStr) {
  if (typeof bigStr !== 'string' || typeof smallStr !== 'string') return 0;
  if (smallStr.length === 0) return 0;

  let count = 0;
  let pos = bigStr.indexOf(smallStr);
  while (pos !== -1) {
    count++;
    pos = bigStr.indexOf(smallStr, pos + smallStr.length); // בלי חפיפות
  }
  return count;
}

countBtn.addEventListener('click', () => {
  const bigStr = bigStringInput.value;
  const smallStr = smallStringInput.value;
  const cnt = countOccurrences(bigStr, smallStr);
  console.log(cnt);
  alert(`Occurrences: ${cnt}`);
});
});
