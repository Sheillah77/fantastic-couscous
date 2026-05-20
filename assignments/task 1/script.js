alert("javascript connected!")
//text editor
let color=document.getElementById("font-colors");
let size=document.getElementById("font-size");
let style=document.getElementById("font-style");
let text=document.getElementById("text");
//font color
color.addEventListener('change',function(){
    text.style.color=color.value;
});

//size
size.addEventListener('change',function(){
    text.style.fontSize=size.value;
});

//style
style.addEventListener('change', function(){
    text.style.fontFamily=style.value;
});






    











    