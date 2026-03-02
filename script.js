const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
ctx.lineWidth = "1";
ctx.strokeStyle = "black";
ctx.beginPath();
ctx.moveTo(0, canvas.height / 2);
ctx.lineTo(canvas.width, canvas.height / 2);
for (let i = 10; i < canvas.width; i = i + 10) {
    if (i % 50 == 0) {
        ctx.moveTo(i, (canvas.height / 2) + 6);
        ctx.lineTo(i, (canvas.height / 2) - 6);
        const XAxisValue = ((i - canvas.width / 2) / 10);
        if (XAxisValue != 0) {
            ctx.fillText(XAxisValue, i - 3, canvas.height / 2 + 17);
        }

    } else {
        ctx.moveTo(i, (canvas.height / 2) + 4);
        ctx.lineTo(i, (canvas.height / 2) - 4);
    }

}
ctx.moveTo(canvas.width / 2, 0);
ctx.lineTo(canvas.width / 2, canvas.height);
for (let i = 10; i < canvas.height; i = i + 10) {
    if (i % 50 == 0) {
        ctx.moveTo(canvas.width / 2 - 6, i);
        ctx.lineTo(canvas.width / 2 + 6, i);
        const YAxisValue = ((i - (canvas.height / 2)) * -1) / 10;
        if (YAxisValue != 0) {
            ctx.fillText(YAxisValue, canvas.width / 2 + 10, i + 4);
        }
    } else {
        ctx.moveTo(canvas.width / 2 - 4, i);
        ctx.lineTo(canvas.width / 2 + 4, i);
    }

}
ctx.stroke();
