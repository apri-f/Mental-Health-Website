document.addEventListener("DOMContentLoaded", function () {

    const severity = localStorage.getItem("severity");
    const severityMap = {
    "Minimal": "Minimal",
    "Mild": "Ringan",
    "Moderate": "Sedang",
    "Moderately Severe": "Cukup Berat",
    "Severe": "Berat"
    };

    const severityText = document.getElementById("severityResult");
    const descriptionText = document.getElementById("descriptionResult");

    const chatBox = document.getElementById("chatBox");
    const input = document.getElementById("userInput");
    const sendBtn = document.getElementById("sendBtn");

    if (!severity) {
        severityText.innerText = "No result found";
        return;
    }

    severityText.innerText = severity;

    // description
    let description = "";

    switch (severity) {
        case "Minimal":
            description = "Hasil asesmen menunjukkan gejala depresi yang sangat rendah. Tetap jaga pola hidup sehat dan keseimbangan aktivitas sehari-hari.";
            break;
        case "Mild":
            description = "Hasil asesmen menunjukkan adanya gejala depresi ringan. Memperhatikan kondisi emosional dan menjaga dukungan sosial dapat membantu.";
            break;
        case "Moderate":
            description = "Hasil asesmen menunjukkan gejala depresi tingkat sedang. Berbicara dengan orang terpercaya atau tenaga profesional dapat menjadi langkah yang baik.";
            break;
        case "Moderately Severe":
            description = "Hasil asesmen menunjukkan gejala depresi yang cukup berat dan dapat memengaruhi aktivitas sehari-hari. Dukungan profesional sangat disarankan.";
            break;
        case "Severe":
            description = "Hasil asesmen menunjukkan gejala depresi berat. Segera pertimbangkan untuk mencari bantuan dari psikolog atau tenaga kesehatan mental profesional.";
            break;
        default:
            description = "";
    }

    descriptionText.innerText = description;

    chatBox.innerHTML = `
    <p>
    <b>AI Assistant:</b><br>
    Halo! Saya siap membantu menjelaskan hasil asesmen Anda dan menjawab pertanyaan seputar kesehatan mental.
    </p>
    `;

    // ======================
    // AI CHAT FUNCTION
    // ======================
    async function sendMessage() {

    const message = input.value.trim();

    if (!message) return;
    chatBox.innerHTML += `
            <p>
                <b>Anda:</b>
                ${message}
            </p>
        `;
    input.value = "";

    const response = await fetch(
        "http://mental-health-backend3-production.up.railway.app/chat",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message,
                severity: severity
            })
        }
    );

    const data = await response.json();

    console.log(
                "AI RESPONSE:",
                data
            );

            chatBox.innerHTML += `
                <p>
                    <b>AI Assistant:</b>
                    ${data.reply}
                </p>
            `;
    
    chatBox.scrollTop =
        chatBox.scrollHeight;
    }

    sendBtn.addEventListener(
    "click",
    sendMessage
    );

    input.addEventListener(
        "keypress",
        function(e) {
            if (e.key === "Enter") {
                sendMessage();
            }
        }
    );

});