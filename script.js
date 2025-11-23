document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('file-upload');
    const uiLayer = document.getElementById('ui-layer');
    const toggleBtn = document.getElementById('toggle-ui');
    const scene = document.querySelector('a-scene');

    // Toggle UI visibility
    toggleBtn.addEventListener('click', () => {
        if (uiLayer.style.display === 'none') {
            uiLayer.style.display = 'block';
        } else {
            uiLayer.style.display = 'none';
        }
    });

    // Handle file upload
    fileInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        console.log('File selected:', file);

        if (file) {
            const url = URL.createObjectURL(file);
            console.log('Created Blob URL:', url);

            // Show preview to verify image works
            const preview = document.getElementById('preview');
            if (preview) {
                preview.src = url;
                preview.style.display = 'block';
            }

            // Auto-hide UI after a short delay to let user see the preview/selection
            // or immediately if preferred. Let's do it immediately but keep the toggle button visible.
            uiLayer.style.display = 'none';

            // Update the A-Frame asset
            const skyAsset = document.getElementById('sky-texture');
            const sky = document.querySelector('a-sky');

            // Clean up previous blob URL if it exists
            const oldUrl = skyAsset.src;
            if (oldUrl && oldUrl.startsWith('blob:')) {
                URL.revokeObjectURL(oldUrl);
            }

            skyAsset.onload = () => {
                console.log('Asset loaded, updating sky...');
                // Force a refresh by re-setting the src attribute
                sky.setAttribute('src', '');
                setTimeout(() => {
                    sky.setAttribute('src', '#sky-texture');
                    console.log('Sky src reset to #sky-texture');
                }, 50);
            };
            skyAsset.src = url;
        }
    });

    // Hide UI when entering VR
    scene.addEventListener('enter-vr', () => {
        uiLayer.style.display = 'none';
        toggleBtn.style.display = 'none'; // Also hide the toggle button in VR
    });

    // Show UI when exiting VR
    scene.addEventListener('exit-vr', () => {
        uiLayer.style.display = 'block';
        toggleBtn.style.display = 'flex'; // Bring back toggle button
    });

    // Mouse wheel zoom
    document.addEventListener('wheel', (event) => {
        const camera = document.querySelector('[camera]');
        if (camera) {
            const currentFov = camera.getAttribute('camera').fov;
            // Default to 80 if attribute is missing
            const fovValue = currentFov ? parseFloat(currentFov) : 80;

            let newFov = fovValue + event.deltaY * 0.05;

            // Clamp FOV between 30 and 110
            newFov = Math.min(Math.max(newFov, 30), 110);

            camera.setAttribute('camera', 'fov', newFov);
        }
    });
});
