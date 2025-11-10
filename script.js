const API_KEY ="AIzaSyBhkGqehxgF_PD1I9KMDYEXDe7Zw8UBFnI"  
const r=new( webkitSpeechRecognition || SpeechRecognitionAlternative())
r.lang='hi-IN';
let output = document.getElementById("out")
function handleclick(){
  output.innerText="Hearing";
  r.start()
}

r.onresult = async(e)=>{
  console.log(e)

  const t = e.results[0][0].transcript
  console.log(t);
  const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
        {
            method: "POST",
            body: JSON.stringify({ contents: [{ parts: [{ text: t }] }] })
        }
    );
    const data= await res.json()
    const reply=data.candidates[0]?.content?.parts[0]?.text

  const speakReply =(text)=>{
    const u = new SpeechSynthesisUtterance(text);
    u.lang="hi-IN"
    const voices= speechSynthesis.getVoices();
    const hivoice = voices.find(v => v.lang === "hi-IN" || v.name.includes("Google Hindi"))
    setTimeout(()=> speechSynthesis.speak(u),100)
  }
  speakReply(reply)
}