
console.log("main.js を読み込みました");

// 質問の言い方
const nameWords = ["名前", "誰"];
const favoriteWords = ["好きなもの", "好きなこと", "ゲーム", "休日"];
const placeWords = ["好きな場所", "場所"];
const rankingWords = ["1位", "一番好き"];
const introductionWords = ["紹介", "自己紹介"];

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

function answer() {
    const question = document.getElementById("question").value;
    const replyBox = document.getElementById("reply");

    replyBox.classList.remove("unknown");

    let message = "";

    if (hasWord(question, nameWords)) {
        message = "ああああです。";
    } else if (hasWord(question, favoriteWords)) {
        message = "ねこ缶、ねこじゃらし、お昼寝です。";
    } else if (hasWord(question, placeWords)) {
        message = "家、公園、コタツです。";
    } else if (hasWord(question, rankingWords)) {
        message = "ねこ缶です。";
    } else if (hasWord(question, introductionWords)) {
        message = "自分の好きなものや場所です。";
    } else {
        message = "その質問には、まだ答えられません。";
        replyBox.classList.add("unknown");
    }

    replyBox.textContent = message;
}
