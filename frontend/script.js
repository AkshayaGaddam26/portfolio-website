fetch("http://localhost:5000/projects")
.then((response) => response.json())
.then((data) => {

    console.log(data);

    const projectSection = document.querySelector(".project");

    data.forEach((project) => {

        projectSection.innerHTML += `
        
        <h3>${project.title}</h3>

        <p>${project.description}</p>

        <a href="${project.githubLink}" target="_blank">
            GitHub Link
        </a>

        <hr>
        
        `;
    });

});