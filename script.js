const navbar=['about','resume','works','blogs','contacts']

const sectionMapper = {
    about:"about-section",
    resume:"resume-section",
    works:"work-section",
    blogs:"blogs-section",
    contacts:"contact-section"
}


function setActiveNav(button) {
    console.log(document.getElementById(button).classList.add("activeNavBar"))
setActiveSection(button)
    for (let key of navbar){
        if (key !=button) {
            console.log(document.getElementById(key))
            document.getElementById(key).classList.remove("activeNavBar")
        }
    }
}

function setActiveSection(button){
    for (let key in sectionMapper){

        console.log( document.getElementById(sectionMapper[key]))
        if (key != button) {
            document.getElementById(sectionMapper[key]).classList.add("inActivesection")
        } else{
            document.getElementById(sectionMapper[key]).classList.remove("inActivesection")
        }

    }
}


 

const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-button')

console.log(form , submitBtn)

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("access_key", "472ff506-9780-4d76-9677-5008a6030b71");

    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Sending...";
    submitBtn.disabled = true;

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Your message has been sent.");
            form.reset();
        } else {
            alert("Error: " + data.message);
        }

    } catch (error) {
        alert("Something went wrong. Please try again.");
    } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
    }
});


function themetoggle(){

    document.documentElement.classList.toggle('dark')
}