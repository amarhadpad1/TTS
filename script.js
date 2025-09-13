const synth = window.speechSynthesis;
let voices = [];

// Populate voices
function populateVoices() {
    voices = synth.getVoices();
    const voiceSelect = document.getElementById("voiceSelect");
    voiceSelect.innerHTML = '<option value="default">Default</option>';

    voices.forEach((voice, index) => {
        if (voice.lang.startsWith("en") || voice.lang.startsWith("hi")) {
            const option = document.createElement("option");
            option.textContent = `${voice.name} (${voice.lang})`;
            option.value = index;
            voiceSelect.appendChild(option);
        }
    });
}
synth.onvoiceschanged = populateVoices;

// Speak text
function speakText() {
    const textArea = document.getElementById("text");
    const text = textArea.value.trim();
    if (!text) { alert("Please enter some text!"); textArea.focus(); return; }

    const lang = document.getElementById("language").value;

    if (synth.speaking) synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;

    const voiceSelect = document.getElementById("voiceSelect");
    const selectedIndex = voiceSelect.value;
    if (selectedIndex !== "default") utterance.voice = voices[selectedIndex];

    utterance.pitch = 1;
    utterance.rate = 1;

    synth.speak(utterance);
}

// Stop speaking
function stopSpeaking() {
    if (synth.speaking) synth.cancel();
}

// Initialize AdSense ads
(adsbygoogle = window.adsbygoogle || []).push({});
