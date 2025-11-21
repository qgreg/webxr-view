document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('file-upload');
    const sky = document.querySelector('a-sky');
    const scene = document.querySelector('a-scene');
    const uiLayer = document.getElementById('ui-layer');

    // Handle file upload
    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const imgData = e.target.result;
                sky.setAttribute('src', imgData);
            };
            reader.readAsDataURL(file);
        }
    });

    // Hide UI when entering VR
    scene.addEventListener('enter-vr', () => {
        uiLayer.style.display = 'none';
    });

    // Show UI when exiting VR
    scene.addEventListener('exit-vr', () => {
        uiLayer.style.display = 'block';
    });
});
