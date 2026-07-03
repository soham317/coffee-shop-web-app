 export const counters = document.querySelectorAll(".stat h2");
// console.log(counters);

counters.forEach(counter => {
  let target = counter.getAttribute("data-target");
  let count = 0;

  let speed = target / 50; // speed control

  let update = setInterval(() => {
    count = count + speed;

    if (count >= target) {
      counter.innerText = "+" + formatNumber(target);
      clearInterval(update);
    } else {
      counter.innerText = "+" + formatNumber(Math.floor(count));
    }
  }, 60);
});

function formatNumber(num){
  if(num >= 1000){
    return (num/1000) + "k";
  }
  return num;
}



// Simple words me samajh: is code me counter koi special cheez nahi hai, bas ek variable
// name hai jo har <h2> element ko represent karta hai. Jab tu document.querySelectorAll(".stat h2")
// likhta hai, to wo saare number wale elements (jaise +250, +10k) ek list me le aata hai. Phir forEach 
// loop us list ke har item pe chalta hai, aur us moment pe counter = ek particular <h2> element hota hai.
// Uske andar se data-target se final number uthaya jata hai, aur count naam ka variable 0 se start hota hai.
// setInterval baar-baar chalta hai aur count ko thoda-thoda badhata hai (speed ke hisaab se), aur har baar 
// counter.innerText update karta hai, isliye screen pe number dheere-dheere badhta dikhta hai. Jab count target
// tak pahunch jata hai, tab animation ruk jaati hai. 