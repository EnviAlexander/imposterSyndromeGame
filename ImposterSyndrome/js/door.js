class Door {
    x = {};
    y = {};
    height = 96;
    width = 96;
    question = "";
    answers = [];
    correctAnswer = "";
    sprite = new Image();

    constructor(x, y, questionData) {
        this.x = x;
        this.y = y;
        this.question = questionData.question;
        this.answers = questionData.answers;
        this.correctAnswer = questionData.correct_answer;
        this.sprite.src = "./images/spr_door.png";
    }

    askQuestion(box, onAnswer) {
        const questionText = box.querySelector("#question-text");
        const answerButtons = box.querySelector("#answer-buttons");

        questionText.textContent = this.question;
        answerButtons.replaceChildren();

        this.answers.forEach((answer) => {
            const button = document.createElement("button");
            button.textContent = answer;

            button.addEventListener("click", () => {
                box.hidden = true;
                onAnswer(answer === this.correctAnswer);
            });

            answerButtons.appendChild(button);
        });

        box.hidden = false;
    }



    detectPlayerTouch(player) {
        return (
            player.x < this.x + this.width &&
            player.x + player.width > this.x &&
            player.y < this.y + this.height &&
            player.y + player.height > this.y
        );
    }
}

export default Door;
