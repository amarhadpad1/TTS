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
    const text = document.getElementById("text").value.trim();
    const lang = document.getElementById("language").value;
    const voiceSelect = document.getElementById("voiceSelect");

    if (!text) { alert("Please enter text!"); return; }
    if (synth.speaking) synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;

    if (voiceSelect.value !== "default") utterance.voice = voices[voiceSelect.value];

    utterance.pitch = 1;
    utterance.rate = 1;

    synth.speak(utterance);
}

// Stop speaking
function stopSpeaking() {
    if (synth.speaking) synth.cancel();
}

// Download TTS audio using VoiceRSS API
function downloadSpeech() {
    const text = document.getElementById("text").value.trim();
    const lang = document.getElementById("language").value;
    if (!text) { alert("Enter text!"); return; }

    // Replace YOUR_API_KEY with a free key from voicerss.org
    const apiKey = "YOUR_API_KEY";
    const url = `https://api.voicerss.org/?key=${apiKey}&hl=${lang}&c=MP3&f=48khz_16bit&src=${encodeURIComponent(text)}`;

    const a = document.createElement("a");
    a.href = url;
    a.download = "speech.mp3";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Initialize AdSense ads
(adsbygoogle = window.adsbygoogle || []).push({});
