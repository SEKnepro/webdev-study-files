import 'cropperjs/dist/cropper.css';
import Cropper from 'cropperjs';

const uploadButton = document.getElementById('upload-button');
const imageUpload = document.getElementById('image-upload');
const displayedImage = document.getElementById('displayed-image');
const cropButton = document.getElementById('crop-button');
const downloadButton = document.getElementById('download-button');
const croppedContainer = document.querySelector('.cropped-container');
const imageCropped = document.getElementById('image-cropped');

let cropper;

// upload img actions

displayedImage.style.display = 'none';
uploadButton.addEventListener('click', () => {
  imageUpload.click();
});

imageUpload.addEventListener('change', (event) => {
  const file = event.target.files[0];

  if (file && file.type.startsWith('image/')) {
    if (file.size > 300 * 1024) {
      alert('Image size must be less than 300KB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      displayedImage.src = e.target.result;
      displayedImage.style.display = 'block';

      if (cropper) {
        cropper.destroy();
      }
      cropper = new Cropper(displayedImage, {
        aspectRatio: NaN,
        viewMode: 1,
        guides: true,
        highlight: true,
        background: true,
        autoCrop: true,
        autoCropArea: 0.8,
        responsive: true,
      });
    };
    reader.readAsDataURL(file);
  }
});

// crop img

cropButton.addEventListener('click', () => {
  if (cropper) {
    const canvas = cropper.getCroppedCanvas();
    imageCropped.src = canvas.toDataURL('image/png');
    croppedContainer.style.display = 'block';
  }
});

// download cropped image
downloadButton.addEventListener('click', () => {
  if (imageCropped.src) {
    const a = document.createElement('a');
    a.href = imageCropped.src;
    a.download = 'cropped-image.png';
    a.click();
  }
});
