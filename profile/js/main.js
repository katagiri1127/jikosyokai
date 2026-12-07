
console.log("main.js を読み込みました");

const nameWords = ["名前", "誰"];
const favoriteWords = ["好きなもの", "好きなこと", "ゲーム", "休日"];
const placeWords = ["好きな場所", "場所"];
const rankingWords = ["1位", "一番好き"];
const introductionWords = ["紹介", "自己紹介"];

const hobbyWords = ["趣味", "好きなこと", "休みの日"];
const foodWords = ["好きな食べ物", "食べ物"];
const hometownWords = ["出身", "どこから"];

const rules = [
    { words: ["嫌いな食べ物", "苦手な食べ物"], reply: "ピーマンが苦手です。" },
    { words: hobbyWords, reply: "ゲームと散歩です。" },
    { words: foodWords, reply: "カレーです。" },
    { words: hometownWords, reply: "名古屋です。" },
    { words: ["好き"], reply: "ねこが好きです。" }
];

function greet() {
    const name = document.getElementById("guest-name").value;
    document.getElementById("reply").textContent =
        name + "さん、こんにちは！ 好きなものランキングも見ていってください。";
}

function hasWord(question, words) {
    for (const word of words) {
        if (question.includes(word)) {
            return true;
        }
    }
    return false;
}

function addMessage(text, who) {
    const bubble = document.createElement("p");
    bubble.textContent = text;
    bubble.className = "bubble " + who;
    document.getElementById("log").appendChild(bubble);

    const log = document.getElementById("log");
    log.scrollTop = log.scrollHeight;
}

function findReply(question) {
    for (const rule of rules) {
        if (hasWord(question, rule.words)) {
            return rule.reply;
        }
    }
    return "";
}

function answer() {
    const question = document.getElementById("question").value;
    addMessage(question, "user");

    const message = findReply(question);

    if (message === "") {
        addMessage("その質問には、まだ答えられません。", "bot unknown");
    } else {
        addMessage(message, "bot");
    }
}

const weather = {
    daily: {
        time: ["2026-12-03", "2026-12-04"],
        temperature_2m_max: [17.6, 11.2],
        temperature_2m_min: [9.4, 6.6]
    }
};

console.log(weather.daily.temperature_2m_max[0]);
console.log(weather.daily.temperature_2m_min[1]);

let count = 0;

function showLength() {
    const question = document.getElementById("question").value;
    document.getElementById("char-count").textContent = question.length + "文字";
}

function clearLog() {
    document.getElementById("log").textContent = "";
    count = 0;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

function send(event) {
    event.preventDefault();
    answer();
    document.getElementById("question").value = "";
    showLength();
    count = count + 1;
    document.getElementById("sent-count").textContent = "送った回数：" + count + "回";
}

document.getElementById("ask-form").addEventListener("submit", send);
document.getElementById("greet-button").addEventListener("click", greet);
document.getElementById("question").addEventListener("input", showLength);
document.getElementById("clear-button").addEventListener("click", clearLog);
