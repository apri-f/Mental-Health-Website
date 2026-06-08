const container = document.getElementById("questionContainer");
const form = document.getElementById("assessmentForm");

const severity =
localStorage.getItem("severity");

if(severity){

    const ulang = confirm(
        "Anda sudah pernah mengisi asesmen. Apakah ingin mengisi ulang?"
    );

    if(!ulang){

        window.location.href =
        "result.html";

    }

}

// Load questions
fetch("../data/assessment-questions.json")
.then(res => res.json())
.then(questions => {

    questions.forEach(q => {

        const div = document.createElement("div");
        div.classList.add("question");

        div.innerHTML = `
            <p>${q.id}. ${q.question}</p>

            <label><input type="radio" name="q${q.id}" value="0" required> Not at all</label>
            <label><input type="radio" name="q${q.id}" value="1"> Several days</label>
            <label><input type="radio" name="q${q.id}" value="2"> More than half the days</label>
            <label><input type="radio" name="q${q.id}" value="3"> Nearly every day</label>
        `;

        container.appendChild(div);
    });
});

form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const answers = {
        Q1: parseInt(document.querySelector('input[name="q1"]:checked').value),
        Q2: parseInt(document.querySelector('input[name="q2"]:checked').value),
        Q3: parseInt(document.querySelector('input[name="q3"]:checked').value),
        Q4: parseInt(document.querySelector('input[name="q4"]:checked').value),
        Q5: parseInt(document.querySelector('input[name="q5"]:checked').value),
        Q6: parseInt(document.querySelector('input[name="q6"]:checked').value),
        Q7: parseInt(document.querySelector('input[name="q7"]:checked').value),
        Q8: parseInt(document.querySelector('input[name="q8"]:checked').value),
        Q9: parseInt(document.querySelector('input[name="q9"]:checked').value)
    };

    console.log("SEND TO BACKEND:", answers);

    try {
        const response = await fetch("http://mental-health-backend3-production.up.railway.app/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(answers)
        });

        console.log("RAW RESPONSE:", response);

        const result = await response.json();

        console.log("RESULT FROM BACKEND:", result);

        if (!result || !result.severity) {
            alert("Backend tidak mengembalikan severity!");
            return;
        }

        localStorage.setItem("severity", result.severity);

        console.log("SAVED TO LOCALSTORAGE:", localStorage.getItem("severity"));

        window.location.href = "result.html";

    } catch (error) {
        console.error("FETCH ERROR:", error);
        alert("Error koneksi ke backend!");
    }
});