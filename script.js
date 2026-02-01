const clock = document.getElementById("clock");

function ZeroRemoval(number) {
  return number < 10 ? "0" + number : number;
}

setInterval(() => {
  let date = new Date();
  let informationDates = `${ZeroRemoval(date.getDate())}.${ZeroRemoval(date.getMonth() + 1)}.${date.getFullYear()} ${ZeroRemoval(date.getHours())}:${ZeroRemoval(date.getMinutes())}:${ZeroRemoval(date.getSeconds())}`;
  clock.innerHTML = informationDates;
}, 1000);
