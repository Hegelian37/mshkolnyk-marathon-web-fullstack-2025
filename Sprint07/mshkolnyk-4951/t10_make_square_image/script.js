function processImage() {
    const url = document.getElementById("image-url").value;
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = url;
    
    img.onload = () => {
        const size = Math.min(img.width, img.height);
        
        // Crop square from center
        const cropCanvas = document.createElement("canvas");
        cropCanvas.width = size;
        cropCanvas.height = size;
        const cropCtx = cropCanvas.getContext("2d");
        
        const sx = img.width > img.height ? (img.width - size) / 2 : 0;
        const sy = img.height > img.width ? (img.height - size) / 2 : 0;
        
        cropCtx.drawImage(img, sx, sy, size, size, 0, 0, size, size);
        const imageData = cropCtx.getImageData(0, 0, size, size);
        const data = imageData.data;
        
        // Make copies of ImageData for R, G, B channels
        const RData = new Uint8ClampedArray(data);
        const GData = new Uint8ClampedArray(data);
        const BData = new Uint8ClampedArray(data);
        
        for (let i = 0; i < data.length; i += 4) {
            // R channel: zero green + blue
            RData[i + 1] = 0;
            RData[i + 2] = 0;
            
            // G channel: zero red + blue
            GData[i] = 0;
            GData[i + 2] = 0;
            
            // B channel: zero red + green
            BData[i] = 0;
            BData[i + 1] = 0;
        }
        
        // Create one big canvas 2x2 grid
        const finalCanvas = document.createElement("canvas");
        finalCanvas.width = size * 2;
        finalCanvas.height = size * 2;
        const finalCtx = finalCanvas.getContext("2d");
        
        function putImage(channelData, x, y, bgColor) {
            const tempCanvas = document.createElement("canvas");
            tempCanvas.width = size;
            tempCanvas.height = size;
            const tempCtx = tempCanvas.getContext("2d");
            const imgData = new ImageData(channelData, size, size);
            tempCtx.putImageData(imgData, 0, 0);
            
            finalCtx.fillStyle = bgColor;
            finalCtx.fillRect(x, y, size, size);
            
            finalCtx.drawImage(tempCanvas, x, y);
        }
        
        const output = document.getElementById("output");
        output.innerHTML = "";
        
        finalCtx.drawImage(cropCanvas, 0, 0);
        putImage(RData, size, 0, "red");
        putImage(GData, 0, size, "lime");
        putImage(BData, size, size, "blue");
        
        output.appendChild(finalCanvas);
    };
    
    img.onerror = () => {
        alert("Failed to load image. Check the URL and try again.");
    };
}
