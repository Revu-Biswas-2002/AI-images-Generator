const generateForm=document.querySelector(".generate-form");
const imageGallery =document.querySelector(".image-gallery");
const OPENAI_API_KEY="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"
const updateImagecard =(imgDataArray)=>{
    imgDataArray.forEach((imgObject,index)=> {
        const imgcard=imageGallery.querySelectorAll(".img-card")[index];
        const imgElement=imgcard.querySelector("img");
        const aiGeneratedImg=`data:image/jpeg;base64,${imgObject.b64_json}`;

    });
}
const generateAiImages=async(userPrompt,userImgQuantity) => {
    try{
        const response=await fetch("https://api.openai.com/v1/images/generations",{
            method:"POST",
            headers:{
                "content-Type":"application/json",
                "Authorization":`Bearer ${OPENAI_API_KEY}`
            },
            body:JSON.stringify({
               prompt:userPrompt,
               n:parseInt(userImgQuantity),
               size:"512x512" ,
               response_format: "b64_json"
            })
        });
        if(!response.ok) throw new Error("Failed to generate images,please try again");6
        const{data}=await response.json();
        console.log(data)
    }
    catch(error){
       alert(error.message)
    }
}
const handleFormSubmission=(e) => {
    e.preventDefault();
    const userPrompt=e.srcElement[0].value;
    const userImgQuantity=e.srcElement[1].value;
    const imgcardMarkup=Array.from({length: userImgQuantity},() =>
    `<div class="img-card loading">
        <img src="image/loader.svg" alt="image">
        <a href="#" class="download-btn">
            <img src="image/" alt="dowmload icon">

        </a>
    </div>`
    ).join("");
    imageGallery.innerHTML=imgcardMarkup;
    generateAi
    console.log(imgcardMarkup);
}
generateForm.addEventListener("submit" ,handleFormSubmission);
