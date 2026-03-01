

function repeatStringNumTimes(str, num){
  let result = "";

  for(let i = 0; i < num; i++){
    result += str;
  }
  return result;
}

repeatStringNumTimes("Hi", 3);  // "HiHiHi"
repeatStringNumTimes("Code", 1); // "Code"
repeatStringNumTimes("JS", 0);   // ""
repeatStringNumTimes("Hello", -2); // ""



