window.addEventListener("load", () => {
    let actions = document.querySelectorAll(".actions");
    actions.forEach(action => {
        action.addEventListener("click", e => {
            e.preventDefault();
            let bind = action.dataset.bind;
            console.log(bind);
            let skills = document.querySelectorAll(".skills");
            skills.forEach(item => {
                item.classList.remove("active");
            })
            let theDiv = document.getElementById(bind);
            console.log(theDiv);
            theDiv.classList.add("active");

        })
    })
})
 
