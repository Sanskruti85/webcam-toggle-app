const video=document.querySelector(".video");
let stream;

async function openCamera() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });

        video.srcObject = stream;
        await video.play();

    } catch (error) {
        console.log("Camera access failed:", error);
    }
}

function stopCamera(){
    if(stream){
        stream.getTracks().forEach(track=> 
            track.stop());
            video.srcObject=null;
            stream=null;
            
        }
    }

  
function takePhoto() {
    const canvas = document.getElementById("canvas");
    const context = canvas.getContext("2d");

    if (!stream || video.videoWidth === 0) {
        console.log("Camera is not ready. Start it first!");
        return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    context.drawImage(video, 0, 0);

    canvas.hidden = false;

    console.log("Photo captured!");
}
