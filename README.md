# 🖼️ Responsive Image Gallery

A responsive image gallery built with **HTML, CSS, and vanilla JavaScript**. Browse images by category, view any image in a full-screen preview, and upload your own images to the gallery, with no frameworks or build tools required.

## 📸 Screenshot

![Image Gallery Screensh](./Assets/Screenshot.png)

> Add a screenshot of your gallery to the repository and update the file name above.

## ✨ Features

- **Category filtering:** switch between All, Cats, Dogs, and Horses
- **Full-screen preview:** click any image to view it larger, and close it with the ✕ button
- **Image upload:** add your own images and assign them to a category
- **Form validation:** alerts if no file is selected, the file isn't an image, or no category is chosen
- **Dynamic file name:** the upload button shows the name of the selected file
- **Responsive grid layout:** adjusts automatically to any screen size using CSS Grid
- **Lazy loading:** images load only when needed for better performance
- **Hover effects:** smooth zoom and tilt animation on images and buttons

## 🛠️ Technologies Used

| Technology | Purpose                                        |
| ---------- | ---------------------------------------------- |
| HTML5      | Page structure, form, and semantic elements    |
| CSS3       | Styling, Flexbox, CSS Grid, and animations     |
| JavaScript | DOM manipulation, filtering, and file handling |

## 📁 Project Structure

```
your-repo-name/
├── Assets/           # Gallery images (Cat1.jpg, Dog1.jpg, Horse1.jpg, ...)
├── index.html        # Page markup
├── style.css         # Styles
├── script.js         # Gallery logic
└── README.md         # Project documentation
```

## 🚀 Getting Started

### Prerequisites

You only need a modern web browser (Chrome, Firefox, Edge, Safari).

### Installation

1. **Clone the repository**

2. **Navigate to the project folder**

3. **Open the project**
   - Double-click `index.html`, or
   - Use the **Live Server** extension in VS Code.

## 📖 Usage

### Filter images
Click a category in the navigation bar (**All**, **Cats**, **Dogs**, or **Horses**) to show only images from that category.

### View an image in full size
Click any image in the gallery to open it in a full-screen overlay. Click the **✕** icon in the top-right corner to close it.

### Upload an image
1. Click **Upload Image** and choose an image file from your device.
2. Select a category from the dropdown.
3. Click **Add Image**. The new image appears in the gallery and can be filtered like the others.

## 🔮 Future Improvements

- [ ] Save uploaded images using `localStorage` or IndexedDB so they persist after a refresh
- [ ] Highlight the active category in the navigation
- [ ] Add next/previous navigation in the full-screen preview
- [ ] Close the preview with the `Esc` key or by clicking the overlay
- [ ] Add a delete option for uploaded images
- [ ] Replace `alert()` messages with inline validation messages
- [ ] Add image captions and a search bar

## 👤 Author

**Mohammad Awais Ahmad**

- GitHub: [@awais-ahmad6968](https://github.com/awais-ahmad6968)
- LinkedIn: [Muhammad Awais Ahmad](https://www.linkedin.com/in/mohammad-awais-ahmad/)
