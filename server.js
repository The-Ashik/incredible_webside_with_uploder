let uplode = document.querySelector("#uplode")
let show = document.querySelector("#show")

uplode.addEventListener("change",function(){
    let file = uplode.files[0];
    let myfile =  URL.createObjectURL(file);

    show.src = myfile;
})