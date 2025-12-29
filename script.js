let playing = false
let music = document.createElement("audio")
music.src = "Pentatonix_-_When_The_Party_Is_Over_CeeNaija.com_.mp3"
function play() {
    if(playing){
        music.pause()
        playing = false
        document.getElementById("jj").innerHTML = "▶️"
    }else{
        music.play()
        playing = true
        document.getElementById("jj").innerHTML = "⏸️"
    }
    
}
let pp;
music.onplaying = function(){
    pp = setInterval(()=>{
    
        document.getElementById("hh").value = (music.currentTime/music.duration)*100
        console.log("worked") 
        let min = music.currentTime/60
        let sec =( music.currentTime%60)/100
        sec = sec.toFixed(2).replace("0.", "")
        document.getElementById("progress").innerText = `${min.toFixed(0)}:${sec}`
    }, 100)

}

music.onpause = function(){
    clearInterval(pp)
}

music.onended = function(){
    clearInterval(pp)
}