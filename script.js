
function checkQuiz() {

    var score = 0;

    var q1 = document.querySelector('input[name="q1"]:checked');
    var q2 = document.querySelector('input[name="q2"]:checked');
    var q3 = document.querySelector('input[name="q3"]:checked');
    var q4 = document.querySelector('input[name="q4"]:checked');
    var q5 = document.querySelector('input[name="q5"]:checked');
    var q6 = document.querySelector('input[name="q6"]:checked');

    if (q1 == null || q2 == null || q3 == null ||
        q4 == null || q5 == null || q6 == null) {

        document.getElementById("result").innerHTML =
            "Please answer all questions.";

    } else {

        if (q1.value == "b") {
            score++;
        }

        if (q2.value == "c") {
            score++;
        }

        if (q3.value == "c") {
            score++;
        }

        if (q4.value == "a") {
            score++;
        }

        if (q5.value == "b") {
            score++;
        }

        if (q6.value == "c") {
            score++;
        }

        document.getElementById("result").innerHTML =
            "Your score is " + score + " out of 6.";
    }
}
