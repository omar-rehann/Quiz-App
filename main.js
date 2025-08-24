let count_question = document.querySelector(".frist h4 span");
let parent_span = document.querySelector(".butllets .spans");
let parent_question = document.querySelector(".second .parent ");
let btn = document.querySelector(".buttons button");
let currentindex = 0;
let rigth_counter = 0;
const countdown = document.getElementById("countdown");
const countdown_text = document.getElementById("countdown").textContent;

// gat all data from file json

function getdata() {
    let myrequest = new XMLHttpRequest();
    myrequest.open("GET", "item.json");
    myrequest.send();
    myrequest.onreadystatechange = function() {
        if (this.status == 200 && this.readyState == 4) {
            let data = JSON.parse(this.responseText);
            let length_data = data.length;
            createBullet(length_data);
            addquaestion(data[currentindex], length_data);
            startcounter(countdown_text);

            btn.onclick = function() {
                if (currentindex < length_data) {
                    let rigth_answer = data[currentindex].right_answer;
                    currentindex++;
                    checkanswer(rigth_answer, length_data);
                    if (currentindex < length_data) {
                        addquaestion(data[currentindex], length_data);
                        handleBullet();
                    } else {
                        if (rigth_counter > 5) {
                            parent_question.innerHTML = `<h4>The Test Is Over! Correct Answers: ${rigth_counter} out of ${length_data}</h4>`;
                        } else {
                            parent_question.innerHTML = `<h4>The Test Is Over! Please Try Agin Answers: ${rigth_counter} out of ${length_data}</h4>`;

                        }
                        parent_question.style.textAlign = "center";
                        btn.disabled = true;
                        btn.style.cursor = "none";
                    }
                }
            }
        }

    }

};
// start timer
function startcounter(duartion) {
    let time = duartion * 60;
    let timer = setInterval(() => {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;
        countdown.textContent = `${minutes}:${seconds}`;
        time--;
        if (time < 0) {
            clearInterval(timer);
            countdown.textContent = "00:00";
        }
    }, 1000)

}
// create bullet => data length
function createBullet(num) {
    count_question.innerHTML = num;
    for (let i = 0; i < num; i++) {
        let element = document.createElement("span");
        if (i == 0) {
            element.className = "active"
        }
        element.style.margin = "0px 3px"
        parent_span.appendChild(element);

    }
};
// add data => all question
function addquaestion(obj, count) {
    if (!obj) {
        return;
    }
    parent_question.innerHTML = '';
    let result = `
        <div class="start">
                    <h4>${obj.title}</h4>
                </div>
                <div class="content">
                    <input type="radio" name="question" answer="${obj.answer_1}" id="answer_1">
                    <label for="answer_1">${obj.answer_1}</label>
                </div>
                <div class="content">
                    <input type="radio" name="question" answer="${obj.answer_2}" id="answer_2">
                    <label for="answer_2">${obj.answer_2}</label>
                </div>
                <div class="content">
                    <input type="radio" name="question" answer="${obj.answer_3}" id="answer_3">
                    <label for="answer_3">${obj.answer_3}</label>
                </div>
                <div class="content">
                    <input type="radio" name="question" answer="${obj.answer_4}" id="answer_4">
                    <label for="answer_4">${obj.answer_4}</label>
                </div>

    `
    parent_question.innerHTML = result;
};
// checkanwer => 
function checkanswer(right_answer, count) {
    let all_inpt = document.getElementsByName("question");
    let answer_now;
    for (let i = 0; i < all_inpt.length; i++) {
        if (all_inpt[i].checked) {
            answer_now = all_inpt[i].getAttribute("answer");
        }
    }
    if (answer_now === right_answer) {
        rigth_counter++;
    }
}
// handle bullet
function handleBullet() {
    let all_spans = parent_span.querySelectorAll("span");
    all_spans.forEach((element, index) => {
        element.className = index === currentindex ? "active" : "";
    });
}

// get All data from ajax

getdata();