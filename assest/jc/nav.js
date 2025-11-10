  let menulist=document.getElementById("menulist")
        menulist.style.maxHeight="0px";
        function toggleMenu(){
            if(menulist.style.maxHeight=="0px")
        {
            menulist.style.maxHeight="300px"
        }else{
            menulist.style.maxHeight="0px"
        }
        }
       
       
const toggleButton=document.getElementById("toggleButton")
toggleButton.addEventListener("click",function(){
    document.body.classList.toggle("dark-mode")
})