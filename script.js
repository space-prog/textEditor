let editable = document.querySelector(".editable"),
    settingsDiv = document.querySelector(".settingsDiv"),
    bold = document.getElementById("bold"),
    italic = document.getElementById("italic"),
    underline = document.getElementById("underline"),
    color = document.getElementById("color"),
    fontSize = document.getElementById("fontSize");

// settings.forEach(item => {
//     item.onclick = () => {
//         text.style.item.dataset.type
//     }
// });

//foreach приклад
let settings = document.querySelectorAll(".settings");

settings.forEach(button => {
    button.onclick = (e) => {
        e.preventDefault();

        let command = button.getAttribute("data-type");

        document.execCommand(command, false, null);
        button.classList.toggle("active");
    };
});

let checkbox = document.querySelectorAll(".checkbox");

checkbox.forEach(item => {
    item.onchange = (e) => {
        if(item.checked) {
            let tag = `<${item.value}>`;
            
            console.log(tag)
            document.execCommand("formatBlock", false, tag)
        }
    }
})

color.oninput = () => {
    document.execCommand("foreColor", false, color.value);
}

fontSize.onchange = () => {
    document.execCommand("fontSize", false, fontSize.value);
};

