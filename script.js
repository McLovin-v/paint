const ctx = canvas.getContext("2d")
let x0, y0

canvas.width = innerWidth
canvas.height = innerHeight

canvas.onmousedown = handleStart
canvas.onmouseup = handleEnd
window.onkeydown = handleKeys
color.oninput = handleColor

handleColor()

function handleColor() {
    ctx.strokeStyle = color.value
}

function handleKeys(e) {
    if ('56789'.includes(e.key)) {
        ctx.lineWidth = e.key
    }
}

function handlePoint(e) {
    const { x, y } = e
    ctx.beginPath()
    ctx.moveTo(x0, y0)
    ctx.lineTo(x, y)
    ctx.lineCap = "round"
    ctx.stroke()
    x0 = x
    y0 = y
}

function handleStart(e) {
    x0 = e.x - 1
    y0 = e.y
    canvas.onmousemove = handlePoint
    handlePoint(e)
}

function handleEnd(e) {
    e.preventDefault()
    canvas.onmousemove = null

} 