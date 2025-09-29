function updateClock() {
  const now = new Date();

  const second = now.getSeconds();
  const minute = now.getMinutes();
  const hour = now.getHours();

  const secondDeg = ((second / 60) * 360)-90;
  const minuteDeg = ((minute / 60) * 360) + ((second/60)*6)-90 ;
  const hourDeg = ((hour % 12) / 12 * 360) + ((minute/60)*30)-90 ;

  document.querySelector('.hand.second').style.transform = `rotate(${secondDeg}deg)`;
  document.querySelector('.hand.minute').style.transform = `rotate(${minuteDeg}deg)`;
  document.querySelector('.hand.hour').style.transform = `rotate(${hourDeg}deg)`;
}

setInterval(updateClock, 1000);
updateClock();
