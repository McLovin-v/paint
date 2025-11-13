const ctx = canvas.getContext("2d")
let x0, y0

canvas.width = innerWidth
canvas.height = innerHeight

canvas.onmousedown = handleStart
canvas.oncontextmenu = handleEnd

function handlePoint(e) {
    const { x, y } = e
    ctx.beginPath()
    ctx.moveTo(x0, y0)
    ctx.strokeStyle = 'white'
    ctx.lineTo(x, y)
    ctx.stroke()
}

function handleStart(e) {
    x0 = e.x
    y0 = e.y
    ctx.fillStyle = 'white'
    ctx.beginPath()
    ctx.arc(x0, y0, 5, 0, 7)
    ctx.fill()
    canvas.onmousemove = handlePoint
}

function handleEnd(e) {
    e.preventDefault()
    canvas.onmousemove = null

} 