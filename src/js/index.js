function createImage() {
  let createBtn = document.getElementById("btn-create");

  createBtn.addEventListener("click", async () => {
    const title = document.getElementById("img-title").value.trim();
    const description = document.getElementById("img-desc").value.trim();
    const url = document.getElementById("img-url").value.trim();

    if (!title || !description || !url) {
      alert("Llena los campos");
      return;
    }

    const doc = { title, description, url };

    const response = await fetch("http://localhost:3000/images", {
      method: "POST",
      body: JSON.stringify(doc),
      headers: { "Content-Type": "application/json" },
    });
  });
}   
createImage();

let seeBtn = document.getElementById("btn-see")

seeBtn.addEventListener("click", (e) => {
    e.preventDefault()
  window.location.href = "posts.html"; 
});