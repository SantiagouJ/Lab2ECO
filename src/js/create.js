let containerImg = document.querySelector(".container-img")

async function fetchData() {
  try {
    const response = await fetch("http://localhost:3000/images");
    const data = await response.json();
    return data
  } catch (error) {
    console.log(error);
  }
}

async function renderImages(){
    const images = await fetchData()
    console.log(images);
    
    containerImg.innerHTML = `
            ${images.map((img) => `
                <div class="post">
                <h2>${img.title}</h2>
                <img src="${img.url}" alt="">
                <p>${img.description}</p>
                <button class="btn-delete" data-id="${img.id}">Delete</button>
                </div>
            `
              ).join("")}`;
    deleteImage()
}

renderImages()

function deleteImage(){
    console.log("hola");
    
    document.querySelectorAll(".btn-delete").forEach((btn) => {
        console.log("gika");
        
        btn.addEventListener("click", async (e) => {
            console.log("Hola");
            
            const id = e.target.getAttribute("data-id");

            let response = await fetch(`http://localhost:3000/images/${id}`, {
            method: "DELETE",
            });
        });
        });
}


