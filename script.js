const gallery = document.querySelector(".gallery");
const full_image_box = document.querySelector(".full-Image");
const cross_icon = document.querySelector(".cross-icon");
const categories = document.querySelector('ul')

const images = [
  { url: "./Assets/Cat1.jpg", catgeory: "Cats" },
  { url: "./Assets/Dog1.jpg", catgeory: "Dogs" },
  { url: "./Assets/Horse1.jpg", catgeory: "Horses" },
  { url: "./Assets/Cat2.jpg", catgeory: "Cats" },
  { url: "./Assets/Dog2.jpg", catgeory: "Dogs" },
  { url: "./Assets/Horse2.jpg", catgeory: "Horses" },
  { url: "./Assets/Cat3.jpg", catgeory: "Cats" },
  { url: "./Assets/Dog3.jpg", catgeory: "Dogs" },
  { url: "./Assets/Cat5.png", catgeory: "Cats" },
  { url: "./Assets/Cat6.png", catgeory: "Cats" },
  { url: "./Assets/Dog4.jpg", catgeory: "Dogs" },
  { url: "./Assets/Horse4.jpg", catgeory: "Horses" },
  { url: "./Assets/Cat4.jpg", catgeory: "Cats" },
  { url: "./Assets/Horse3.jpg", catgeory: "Horses" },
];

function renderImages(arr) {

const fragment = document.createDocumentFragment();

  gallery.innerHTML = ""

  arr.forEach((img) => {
    const image = document.createElement("img");
    image.src = img.url;
    image.loading = "lazy"
    fragment.append(image);
  });
  gallery.append(fragment);
}

//Initial Rendering

renderImages(images);

// Event Bubbling
gallery.addEventListener("click", function (e) {
  const targetImage = e.target.closest("img");
  if (!targetImage)
     return;

  full_image_box.style.display = "flex";
  const full_image = full_image_box.querySelector("img");
  full_image.src = targetImage.src;
});

// Cross-Button Handling
cross_icon.addEventListener("click", function (e) {
  full_image_box.style.display = "none";
});

categories.addEventListener("click", function(e){
    const TargetCat = e.target.closest("li")

    if(!TargetCat)
      return

    const selected_name = TargetCat.textContent.trim()

    if(selected_name === "All"){
        renderImages(images)
        return
}
    const filtered_images = images.filter(image=> image.catgeory === selected_name)

    renderImages(filtered_images)
})

// Form Handling

const form = document.querySelector("form")
const upload_btn = document.querySelector("#Upload-label")
const original_input = document.querySelector("#imageFile")


original_input.addEventListener("change", function(e){
  let file = e.target.files[0]
  if(file){
    upload_btn.textContent = file.name

  }
})

form.addEventListener('submit', function(e){

    e.preventDefault()
  
    let file = original_input.files[0]
  
    if(!file){
      alert("Please, Select a file!")
      return
    }
  
    if(!(file.type.startsWith("image/"))){
      alert("Please select an IMAGE file!")
      return
    }
    let categoryValue = document.querySelector("#category").value

    if(!categoryValue){
      alert("Please, Select a Category!")
      return
    }

    const ImageURL = URL.createObjectURL(file)

    const newImage = {
      url: ImageURL,
      catgeory: categoryValue
    }

    images.push(newImage)

    renderImages(images)

    this.reset()

    upload_btn.textContent = "Upload Image"
})