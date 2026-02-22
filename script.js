function display() {
  let today = new Date();
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  let month = months[today.getMonth()];
  let hour = today.getHours();
  let min = today.getMinutes();
  let sec = today.getSeconds();
  let day = today.getDate();

  day = day < 10 ? (day = "0" + day) : day;
  min = min < 10 ? (min = "0" + min) : min;
  sec = sec < 10 ? (sec = "0" + sec) : sec;

  if (hour > 12) {
    hour -= 12;
    noon = "PM";
  } else {
    noon = "AM";
  }

  hour = hour < 10 ? (hour = "0" + hour) : hour;
  document.querySelector("#clock").innerHTML =
    day +
    " " +
    month +
    " " +
    today.getFullYear() +
    " | " +
    hour +
    ":" +
    min +
    ":" +
    sec +
    " " +
    noon;
}
setInterval(display, 100);

const greetings = [
  "Wishing you a productive and successful day 🚀",
  "Hope you have a great learning session today 📚",
  "May your code run perfectly without bugs today 😄",
  "Stay energized and focused all day 🔋",
  "Today is a new chance to do something amazing 🌞",
  "Keep pushing forward — you’ve got this 💪",
  "Keep going, you're doing great 👏",
  "Stay positive and keep coding 💻",
  "Every day is a new opportunity to grow ✨",
  "Wishing you all the best today 🌿",
  "Believe in yourself and make today count 🌟",
  "Small progress is still progress — keep moving 📈",
  "Stay curious and keep learning new things 🔍",
  "Make today better than yesterday 🔥",
  "Focus, code, and succeed 🎯",
  "You are closer to your goal than you think 🧠",
  "Do something today that your future self will thank you for 🙌",
  "Keep your mind sharp and your code clean 🧩",
  "Stay consistent and success will follow ⏳",
  "Another day, another chance to shine ✨",
];

function getGreetingOfDay() {
  const today = new Date();

  // lấy số ngày từ đầu năm
  const start = new Date(today.getFullYear(), 0, 0);
  const diff = today - start;
  const oneDay = 1000 * 60 * 60 * 24;
  const dayOfYear = Math.floor(diff / oneDay);

  // chọn câu chào theo ngày
  const index = dayOfYear % greetings.length;
  return greetings[index];
}

document.querySelector("#greeting").innerHTML = getGreetingOfDay();
