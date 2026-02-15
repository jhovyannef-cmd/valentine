let images = [
  "pic1.jpg",
  "pic2.jpg",
  "pic3.jpg",
  "pic4.jpg",
  "pic5.jpg",
  "pic6.jpg",
  "pic7.jpg",
  "pic8.jpg"
];let index = 0;

let message =
"Hi my loveyyyy, late na pero at least I’ll try HAHAHAHAHAHAHAHAHA 💖\n\n" +
"Before this day ends, gusto ko lang sabihin na mahal na mahal kita, at sobrang thankful ako sa lahat ng efforts mo. Hindi man palaging nasasabi, pero lahat yun nakikita ko, nararamdaman ko, at sobrang naa-appreciate ko.\n\n" +
"Thank you palagi, mahal. Thank you sa pag-intindi, sa pag-alaga, at sa pagiging sandalan ko kahit hindi mo na sinasabi. I love you so much, at sobrang proud ako sa lahat ng ginagawa mo at sa kung sino ka ngayon ❤️\n\n" +
"Alam kong hindi palaging masaya ang lahat. May mga araw na pagod tayo, may tampuhan, may misunderstandings, at minsan may mga salitang nasasabi na hindi naman talaga natin ibig sabihin. Pero sa kabila ng lahat ng yun, sana palagi nating piliin ang isa’t isa — kahit mahirap, kahit pagod, kahit parang gusto nang sumuko :))\n\n" +
"Hindi man ako palaging sweet, at alam kong minsan nafifeel mo na sobrang sama na ng ugali ko. Pasensya na kung may mga pagkakataon na nasasaktan kita kahit hindi ko sinasadya. Sana sa lahat ng yun, piliin mo pa rin ako, dahil ako, ikaw lang palagi ang pipiliin ko.\n\n" +
"Ikaw ang tahanan ko, ikaw ang pahinga ko, at ikaw ang palagi kong uuwian. Sana alam mo na hindi lang kita mahal kapag masaya, kundi pati sa mga araw na mahirap at magulo ang lahat.\n\n" +
"Mahal na mahal kita. Hindi lang ngayon, hindi lang ngayong araw, kundi araw-araw.\n\n" +
"Happy Birthday 🎂\nHappy Valentine’s Day 💘\nHappy Monthsary ❤️\n\n" +
"I’m always here for you. Always.";

let textIndex = 0;

function typeMessage() {
    if (textIndex < message.length) {
        document.getElementById("typingText").innerHTML +=
            message.charAt(textIndex).replace("\n", "<br>");
        textIndex++;
        setTimeout(typeMessage, 120);
    } else {
        document.getElementById("finalLove").style.display = "block";
    }
}
function changeImage() {
    index++;
    if (index >= images.length) index = 0;
    document.getElementById("slide").src = images[index];
}

function sayYes() {
    document.getElementById("questionScreen").style.display = "none";
    document.getElementById("mainContent").style.display = "block";

    document.getElementById("bgMusic").play();
    setInterval(changeImage, 5000);
    typeMessage();
}

function sayNo() {
    document.getElementById("response").innerHTML = "😢 Please say yes 🥺";
}

function createFalling() {
  const fall = document.createElement("div");
  fall.classList.add("fall");

  const icons = ["❤️", "🌸"];
  fall.innerText = icons[Math.floor(Math.random() * icons.length)];

  fall.style.left = Math.random() * window.innerWidth + "px";
  fall.style.animationDuration = Math.random() * 5 + 5 + "s";
  fall.style.fontSize = Math.random() * 20 + 15 + "px";

  document.body.appendChild(fall);

  setTimeout(() => {
    fall.remove();
  }, 10000);
}

setInterval(createFalling, 400);