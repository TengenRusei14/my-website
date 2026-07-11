window.onload = function() { 

    let canvas = document.getElementById("paint-canvas");
    let context = canvas.getContext("2d");
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.shadowblur = 20;
    context.shadowColor = "#000000"
    let boundings = canvas.getBoundingClientRect();
    let range = document.getElementById("brush").value; 
    let mouseX = 0;
    let mouseY = 0;
    let isDrawing = false;
    context.strokeStyle = 'black';

    // Brush size
    let brush = document.getElementById('brush');
    brush.addEventListener('input', function(brush) {
        context.lineWidth = brush.target.value;
    });

    // Colors
    let colors = document.getElementsByClassName('colors')[0];
    colors.addEventListener('click', function(event) {
        context.strokeStyle = event.target.value || 'black';
    });

    // Mouse Coordinates
    function setMouseCoordinates(event) {
        boundings = canvas.getBoundingClientRect(); 
        mouseX = event.clientX - boundings.left;
        mouseY = event.clientY - boundings.top;
    }

    // Mouse Down
    canvas.addEventListener('mousedown', function(event) {
        setMouseCoordinates(event);
        isDrawing = true;
        context.beginPath();
        context.moveTo(mouseX, mouseY);
    });

    // Mouse Move
    canvas.addEventListener('mousemove', function(event) {
        setMouseCoordinates(event);
        if (isDrawing) {
            context.lineTo(mouseX, mouseY);
            context.stroke();
        }
    });

    // Mouse Up
    canvas.addEventListener('mouseup', function(event) {
        setMouseCoordinates(event); 
        isDrawing = false;
    });

    // Clear Button
    let clearButton = document.getElementById('clear');
    clearButton.addEventListener('click', function() {
        context.clearRect(0, 0, canvas.width, canvas.height);
    });

    // Save Button
    let saveButton = document.getElementById('save');
    saveButton.addEventListener('click', function() {
        let imageName = prompt('Please enter image name');
        let canvasDataURL = canvas.toDataURL();
        let a = document.createElement('a');
        a.href = canvasDataURL;
        a.download = imageName || 'drawing';
        a.click();
    });

};