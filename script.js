const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const messages = [
    "Keno Na Keno????? 🥺",
    "Thik korchona kintu!! 😳",
    "Dhurr bhallagena 💔",
    "Dekhi kotokkhon na bolte paro 😔",
    "Korona erom!!! 😭",
    "Please mommy 🥹",
    "Haa bolo nahole rrb te jhar khabe 😢",
    "Bolbena?! 😏"
];

noBtn.addEventListener("click", () => {
    const text = document.createElement("div");
    text.classList.add("floating-text");
    text.innerText = messages[Math.floor(Math.random() * messages.length)];

    const x = Math.random() * (window.innerWidth - 200);
    const y = Math.random() * (window.innerHeight - 100);

    text.style.left = `${x}px`;
    text.style.top = `${y}px`;

    document.body.appendChild(text);

    setTimeout(() => {
        text.remove();
    }, 2500);
});

yesBtn.addEventListener("click", () => {
    window.location.href = "yes.html";
});
