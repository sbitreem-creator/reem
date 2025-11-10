 const toTOP=document.querySelector(".to-top");
        window.addEventListener("scroll",()=>{
            if(window.pageYOffset>100)
            {
                toTOP.classList.add("active");

            }
            else
            {
                toTOP.classList.remove("active");
            }
        })

        toTOP.addEventListener('click',()=>
        {
            window.scrollTo({
                top:0,
                behavior:"smooth", })
        }
    )

           
               