
//excecute this only after full html content is fully loaded
document.addEventListener("DOMContentLoaded" , function(){
    let count = 0;

    const countel = document.getElementById("counter");
    const plusel = document.getElementById("plusbtn")
    const minel = document.getElementById("minusbtn");
    const resetel = document.getElementById("resetbtn")
    const saveel = document.getElementById("savebtn");
    const loadel = document.getElementById("loadbtn");

    plusel.addEventListener("click" , increaseCount);
    minel.addEventListener("click" , decreaseCount);
    resetel.addEventListener("click" , resetCount);
    saveel.addEventListener("click" , saveCount);
    loadel.addEventListener("click" , loadCount);

    function updateCount()
    {
        countel.innerText = count;
    }

    function increaseCount()
    {
        count++;
        updateCount();
    }

    function decreaseCount()
    {
        if(count > 0)
        {
            count--;
        }
        updateCount();
    }

    function resetCount()
    {
        count = 0;
        updateCount();
    }

    //localstorage has setitem and getitem , it stores data in key val pais
    //and those key val pairs are in string type
    function saveCount()
    {
        localStorage.setItem("countval" , count);
    }

    function loadCount()
    {
        let saved = localStorage.getItem("countval");

        if(saved != null)
        {
            count = Number(saved);
            updateCount();
        }
    }

})

